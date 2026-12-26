import { t as canonicalSourceUrl } from "./source-url-DfOTpd5Q.mjs";
// node_modules/.nitro/vite/services/ssr/assets/source-health.server-BzmZBflN.js
var SIX_HOURS = 216e5;
var TIMEOUT_MS = 4e3;
var MAX_HOPS = 3;
var globalChecks = globalThis;
function flights() {
	globalChecks.__sourceChecks ??= /* @__PURE__ */ new Map();
	return globalChecks.__sourceChecks;
}
function asStatus(value) {
	if (value === "up" || value === "problem" || value === "down") return value;
	return "unknown";
}
async function readSourceHealth(urls) {
	const unique = [];
	const seen = /* @__PURE__ */ new Set();
	for (const raw of urls) {
		const url = canonicalSourceUrl(raw);
		if (!url || seen.has(url)) continue;
		seen.add(url);
		unique.push(url);
		if (unique.length >= 40) break;
	}
	const { getSql } = await import("./db-B9aaTg7o.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	const now = Date.now();
	const cached = /* @__PURE__ */ new Map();
	if (unique.length) {
		const rows = [];
		for (const url of unique) {
			const found = await sql`
        select url_key, status, http_status, checked_at
        from source_health
        where url_key = ${url}
      `;
			rows.push(...found);
		}
		for (const row of rows) {
			const checkedAt = Number(row.checked_at);
			if (!Number.isFinite(checkedAt) || now - checkedAt > SIX_HOURS) continue;
			cached.set(row.url_key, {
				url: row.url_key,
				status: asStatus(row.status),
				checkedAt
			});
		}
	}
	const fresh = await runPool(unique.filter((url) => !cached.has(url)), 3, (url) => checkOne(sql, url));
	const byUrl = new Map(cached);
	for (const item of fresh) byUrl.set(item.url, item);
	return urls.map((raw) => {
		const url = canonicalSourceUrl(raw);
		if (!url) return {
			url: raw,
			status: "unknown",
			checkedAt: null
		};
		return byUrl.get(url) ?? {
			url,
			status: "unknown",
			checkedAt: null
		};
	});
}
async function checkOne(sql, url) {
	const existing = flights().get(url);
	if (existing) return existing;
	const job = probeAndStore(sql, url).finally(() => flights().delete(url));
	flights().set(url, job);
	return job;
}
async function probeAndStore(sql, url) {
	const result = await probe(url);
	const checkedAt = Date.now();
	await sql`
    insert into source_health (url_key, status, http_status, checked_at)
    values (${url}, ${result.status}, ${result.http}, ${checkedAt})
    on conflict (url_key) do update
      set status = excluded.status, http_status = excluded.http_status, checked_at = excluded.checked_at
  `;
	return {
		url,
		status: result.status,
		checkedAt
	};
}
async function probe(start) {
	let url = start;
	for (let hop = 0; hop < MAX_HOPS; hop += 1) {
		const response = await request(url, "HEAD");
		if (response.kind === "error") return {
			status: response.status,
			http: null
		};
		if (response.status === 405 || response.status === 501) {
			const follow = await request(url, "GET");
			if (follow.kind === "error") return {
				status: follow.status,
				http: null
			};
			if (follow.status >= 300 && follow.status < 400 && follow.location) {
				const next = canonicalSourceUrl(new URL(follow.location, url).toString());
				if (!next) return {
					status: "problem",
					http: follow.status
				};
				url = next;
				continue;
			}
			return {
				status: classifyHttp(follow.status),
				http: follow.status
			};
		}
		if (response.status >= 300 && response.status < 400 && response.location) {
			const next = canonicalSourceUrl(new URL(response.location, url).toString());
			if (!next) return {
				status: "problem",
				http: response.status
			};
			url = next;
			continue;
		}
		return {
			status: classifyHttp(response.status),
			http: response.status
		};
	}
	return {
		status: "problem",
		http: null
	};
}
function classifyHttp(status) {
	if (status >= 200 && status < 400) return "up";
	if (status === 404 || status === 410) return "down";
	return "problem";
}
async function request(url, method) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
	try {
		const response = await fetch(url, {
			method,
			redirect: "manual",
			signal: controller.signal,
			headers: {
				accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
				"user-agent": "HouseLights/1.0 (link check)"
			}
		});
		if (response.body) await response.body.cancel().catch(() => void 0);
		return {
			kind: "http",
			status: response.status,
			location: response.headers.get("location")
		};
	} catch (err) {
		return {
			kind: "error",
			status: errorStatus(err)
		};
	} finally {
		clearTimeout(timer);
	}
}
function errorStatus(err) {
	const code = readCode(err);
	if (code === "ENOTFOUND" || code === "ECONNREFUSED" || code === "EHOSTUNREACH" || code === "ENETUNREACH" || code === "EAI_AGAIN") return "down";
	return "problem";
}
function readCode(err) {
	if (!err || typeof err !== "object") return "";
	const direct = "code" in err && typeof err.code === "string" ? err.code : "";
	if (direct) return direct;
	const cause = "cause" in err ? err.cause : null;
	if (cause && typeof cause === "object" && "code" in cause && typeof cause.code === "string") return cause.code;
	return "";
}
async function runPool(items, size, task) {
	const results = [];
	let index = 0;
	async function worker() {
		while (index < items.length) {
			const current = index;
			index += 1;
			const item = items[current];
			if (item === void 0) return;
			results[current] = await task(item);
		}
	}
	await Promise.all(Array.from({ length: Math.min(size, items.length) }, () => worker()));
	return results;
}
export { readSourceHealth };
