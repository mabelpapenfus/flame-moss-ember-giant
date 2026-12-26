import { canonicalSourceUrl } from "@/lib/source-url";

export type SourceStatus = "up" | "problem" | "down" | "unknown";

export type SourceCheck = {
  url: string;
  status: SourceStatus;
  checkedAt: number | null;
};

const SIX_HOURS = 6 * 60 * 60 * 1000;
const TIMEOUT_MS = 4000;
const MAX_HOPS = 3;

type Row = { url_key: string; status: string; http_status: number | null; checked_at: number };

const globalChecks = globalThis as typeof globalThis & {
  __sourceChecks?: Map<string, Promise<SourceCheck>>;
};

function flights(): Map<string, Promise<SourceCheck>> {
  globalChecks.__sourceChecks ??= new Map();
  return globalChecks.__sourceChecks;
}

function asStatus(value: string): SourceStatus {
  if (value === "up" || value === "problem" || value === "down") return value;
  return "unknown";
}

export async function readSourceHealth(urls: string[]): Promise<SourceCheck[]> {
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const raw of urls) {
    const url = canonicalSourceUrl(raw);
    if (!url || seen.has(url)) continue;
    seen.add(url);
    unique.push(url);
    if (unique.length >= 40) break;
  }
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const now = Date.now();
  const cached = new Map<string, SourceCheck>();
  if (unique.length) {
    const rows: Row[] = [];
    for (const url of unique) {
      const found = await sql<Row>`
        select url_key, status, http_status, checked_at
        from source_health
        where url_key = ${url}
      `;
      rows.push(...found);
    }
    for (const row of rows) {
      const checkedAt = Number(row.checked_at);
      if (!Number.isFinite(checkedAt) || now - checkedAt > SIX_HOURS) continue;
      cached.set(row.url_key, { url: row.url_key, status: asStatus(row.status), checkedAt });
    }
  }

  const pending = unique.filter((url) => !cached.has(url));
  const fresh = await runPool(pending, 3, (url) => checkOne(sql, url));
  const byUrl = new Map<string, SourceCheck>(cached);
  for (const item of fresh) byUrl.set(item.url, item);

  return urls.map((raw) => {
    const url = canonicalSourceUrl(raw);
    if (!url) return { url: raw, status: "unknown" as const, checkedAt: null };
    return byUrl.get(url) ?? { url, status: "unknown" as const, checkedAt: null };
  });
}

async function checkOne(
  sql: Awaited<ReturnType<(typeof import("@/lib/db"))["getSql"]>>,
  url: string,
): Promise<SourceCheck> {
  const existing = flights().get(url);
  if (existing) return existing;
  const job = probeAndStore(sql, url).finally(() => flights().delete(url));
  flights().set(url, job);
  return job;
}

async function probeAndStore(
  sql: Awaited<ReturnType<(typeof import("@/lib/db"))["getSql"]>>,
  url: string,
): Promise<SourceCheck> {
  const result = await probe(url);
  const checkedAt = Date.now();
  await sql`
    insert into source_health (url_key, status, http_status, checked_at)
    values (${url}, ${result.status}, ${result.http}, ${checkedAt})
    on conflict (url_key) do update
      set status = excluded.status, http_status = excluded.http_status, checked_at = excluded.checked_at
  `;
  return { url, status: result.status, checkedAt };
}

async function probe(start: string): Promise<{ status: Exclude<SourceStatus, "unknown">; http: number | null }> {
  let url = start;
  for (let hop = 0; hop < MAX_HOPS; hop += 1) {
    const response = await request(url, "HEAD");
    if (response.kind === "error") return { status: response.status, http: null };
    if (response.status === 405 || response.status === 501) {
      const follow = await request(url, "GET");
      if (follow.kind === "error") return { status: follow.status, http: null };
      if (follow.status >= 300 && follow.status < 400 && follow.location) {
        const next = canonicalSourceUrl(new URL(follow.location, url).toString());
        if (!next) return { status: "problem", http: follow.status };
        url = next;
        continue;
      }
      return { status: classifyHttp(follow.status), http: follow.status };
    }
    if (response.status >= 300 && response.status < 400 && response.location) {
      const next = canonicalSourceUrl(new URL(response.location, url).toString());
      if (!next) return { status: "problem", http: response.status };
      url = next;
      continue;
    }
    return { status: classifyHttp(response.status), http: response.status };
  }
  return { status: "problem", http: null };
}

function classifyHttp(status: number): Exclude<SourceStatus, "unknown"> {
  if (status >= 200 && status < 400) return "up";
  if (status === 404 || status === 410) return "down";
  return "problem";
}

type ProbeResponse =
  | { kind: "http"; status: number; location: string | null }
  | { kind: "error"; status: "down" | "problem" };

async function request(url: string, method: "HEAD" | "GET"): Promise<ProbeResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method,
      redirect: "manual",
      signal: controller.signal,
      headers: {
        accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        "user-agent": "HouseLights/1.0 (link check)",
      },
    });
    if (response.body) await response.body.cancel().catch(() => undefined);
    return { kind: "http", status: response.status, location: response.headers.get("location") };
  } catch (err) {
    return { kind: "error", status: errorStatus(err) };
  } finally {
    clearTimeout(timer);
  }
}

function errorStatus(err: unknown): "down" | "problem" {
  const code = readCode(err);
  if (
    code === "ENOTFOUND" ||
    code === "ECONNREFUSED" ||
    code === "EHOSTUNREACH" ||
    code === "ENETUNREACH" ||
    code === "EAI_AGAIN"
  ) {
    return "down";
  }
  return "problem";
}

function readCode(err: unknown): string {
  if (!err || typeof err !== "object") return "";
  const direct = "code" in err && typeof err.code === "string" ? err.code : "";
  if (direct) return direct;
  const cause = "cause" in err ? err.cause : null;
  if (cause && typeof cause === "object" && "code" in cause && typeof cause.code === "string") return cause.code;
  return "";
}

async function runPool<T, R>(items: T[], size: number, task: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const current = index;
      index += 1;
      const item = items[current];
      if (item === undefined) return;
      results[current] = await task(item);
    }
  }
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, () => worker()));
  return results;
}
