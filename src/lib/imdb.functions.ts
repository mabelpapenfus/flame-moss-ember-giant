import { createServerFn } from "@tanstack/react-start";
import { fuzzyScore } from "@/lib/fuzzy";

export type ImdbHit = {
  id: string;
  name: string;
  year: string;
  kind: "movie" | "series" | "other";
  kindLabel: string;
  poster: string | null;
  cast: string | null;
  score: number;
};

export type LookupTitle = {
  id: string;
  name: string;
  year: string;
  rating: number | null;
  imdbUrl: string;
  poster: string | null;
  posterLarge: string | null;
  posterAlt: string | null;
  plot: string;
  kind: "movie" | "series";
  genres: string[];
  country: string;
};

type SuggestionRaw = {
  id?: string;
  l?: string;
  q?: string;
  qid?: string;
  y?: number;
  yr?: string;
  s?: string;
  i?: { imageUrl?: string };
};

const cache = new Map<string, { at: number; hits: ImdbHit[] }>();
const CACHE_MS = 10 * 60 * 1000;

function suggestUrl(query: string): string {
  const trimmed = query.trim().toLowerCase();
  const first = trimmed[0] ?? "x";
  const key = /[a-z0-9]/.test(first) ? first : "x";
  return `https://v3.sg.media-imdb.com/suggestion/${key}/${encodeURIComponent(trimmed)}.json`;
}

function kindFrom(qid?: string, q?: string): "movie" | "series" | "other" {
  const blob = `${qid ?? ""} ${q ?? ""}`.toLowerCase();
  if (blob.includes("series") || blob.includes("mini")) return "series";
  if (
    blob.includes("movie") ||
    blob.includes("feature") ||
    blob.includes("short") ||
    blob.includes("video")
  ) {
    return "movie";
  }
  return "other";
}

function thumb(url?: string): string | null {
  if (!url || !url.startsWith("http")) return null;
  if (url.includes("._V1_")) return url.replace(/\._V1_.*$/, "._V1_UX240_.jpg");
  return url;
}

function asPlot(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, 600);
}

function asYear(value: unknown): string {
  if (typeof value === "number" && Number.isFinite(value)) return String(Math.trunc(value));
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed && trimmed.toLowerCase() !== "null") return trimmed;
  }
  return "";
}

function parseRating(value: unknown): number | null {
  const num = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  if (!Number.isFinite(num) || num <= 0 || num > 10) return null;
  return Math.round(num * 10) / 10;
}

function metahub(id: string, size: "small" | "medium"): string {
  return `https://images.metahub.space/poster/${size}/${id}/img`;
}

async function fetchSuggestions(query: string): Promise<ImdbHit[]> {
  const key = query.trim().toLowerCase();
  const cached = cache.get(key);
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.hits;

  const response = await fetch(suggestUrl(key), {
    headers: {
      accept: "application/json",
      "user-agent": "Mozilla/5.0 HouseLights/1.0",
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("IMDb search is unavailable.");
  const json = (await response.json()) as { d?: SuggestionRaw[] };
  const raw = Array.isArray(json.d) ? json.d : [];
  const hits = raw
    .filter((item) => typeof item.id === "string" && item.id.startsWith("tt") && item.l)
    .slice(0, 12)
    .map((item, index) => {
      const name = item.l!.trim();
      const kind = kindFrom(item.qid, item.q);
      return {
        id: item.id!,
        name,
        year: asYear(item.yr) || asYear(item.y),
        kind,
        kindLabel: item.q?.trim() || (kind === "series" ? "series" : "title"),
        poster: thumb(item.i?.imageUrl),
        cast: item.s?.trim() || null,
        score: fuzzyScore(key, name) + Math.max(0, 8 - index),
      } satisfies ImdbHit;
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);

  cache.set(key, { at: Date.now(), hits });
  return hits;
}

type CinemetaMeta = {
  name?: string;
  year?: string;
  imdbRating?: string | number;
  poster?: string;
  genre?: string[];
  genres?: string[];
  country?: string;
  description?: string;
};

async function fetchCinemeta(kind: "movie" | "series", id: string): Promise<CinemetaMeta | null> {
  const response = await fetch(`https://v3-cinemeta.strem.io/meta/${kind}/${id}.json`, {
    headers: { accept: "application/json", "user-agent": "HouseLights/1.0" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return null;
  const json = (await response.json()) as { meta?: CinemetaMeta };
  const meta = json.meta;
  if (!meta || (!meta.name && !meta.imdbRating && !meta.year)) return null;
  return meta;
}

export const searchImdb = createServerFn({ method: "GET" })
  .validator((input: { q: string }) => {
    const q = String(input?.q ?? "").trim();
    if (q.length < 2 || q.length > 80) throw new Error("Type at least 2 characters.");
    return { q };
  })
  .handler(async ({ data }): Promise<{ ok: true; hits: ImdbHit[] } | { ok: false; error: string }> => {
    try {
      const hits = await fetchSuggestions(data.q);
      return { ok: true, hits };
    } catch {
      return { ok: false, error: "IMDb search is unreachable right now." };
    }
  });

export const lookupImdb = createServerFn({ method: "GET" })
  .validator((input: {
    id: string;
    kind?: "movie" | "series" | "other";
    nameHint?: string;
    yearHint?: string;
    posterHint?: string | null;
  }) => {
    const id = String(input?.id ?? "");
    if (!/^tt\d{5,10}$/.test(id)) throw new Error("That is not an IMDb title.");
    const kind = input?.kind === "series" || input?.kind === "movie" ? input.kind : "other";
    return {
      id,
      kind,
      nameHint: String(input?.nameHint ?? "").slice(0, 180),
      yearHint: String(input?.yearHint ?? "").slice(0, 40),
      posterHint: input?.posterHint && String(input.posterHint).startsWith("http") ? String(input.posterHint) : null,
    };
  })
  .handler(async ({ data }): Promise<{ ok: true; title: LookupTitle } | { ok: false; error: string }> => {
    const order: Array<"movie" | "series"> = data.kind === "series" ? ["series", "movie"] : ["movie", "series"];
    let meta: CinemetaMeta | null = null;
    let resolved: "movie" | "series" = order[0];
    try {
      for (const kind of order) {
        const next = await fetchCinemeta(kind, data.id);
        if (!next) continue;
        meta = next;
        resolved = kind;
        if (parseRating(next.imdbRating) != null || next.name) break;
      }
    } catch {
      meta = null;
    }

    if (!meta && !data.nameHint) {
      return { ok: false, error: "Couldn't pull that title from IMDb." };
    }

    const genres = Array.isArray(meta?.genres)
      ? meta!.genres
      : Array.isArray(meta?.genre)
        ? meta!.genre
        : [];

    const amazon = data.posterHint;
    const title: LookupTitle = {
      id: data.id,
      name: data.nameHint || meta?.name || "Untitled",
      year: asYear(meta?.year) || data.yearHint,
      rating: parseRating(meta?.imdbRating),
      imdbUrl: `https://www.imdb.com/title/${data.id}/`,
      poster: amazon || metahub(data.id, "small"),
      posterLarge: amazon || metahub(data.id, "medium"),
      posterAlt: amazon ? metahub(data.id, "medium") : null,
      plot: asPlot(meta?.description),
      kind: resolved,
      genres: genres.filter((genre) => typeof genre === "string").slice(0, 6),
      country: typeof meta?.country === "string" ? meta.country : "",
    };
    return { ok: true, title };
  });
