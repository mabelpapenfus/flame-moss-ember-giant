import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as fuzzyScore } from "./fuzzy-B_yB3CkW.mjs";
// node_modules/.nitro/vite/services/ssr/assets/imdb.functions-DrzVEi3u.js
var cache = /* @__PURE__ */ new Map();
var CACHE_MS = 6e5;
function suggestUrl(query) {
	const trimmed = query.trim().toLowerCase();
	const first = trimmed[0] ?? "x";
	return `https://v3.sg.media-imdb.com/suggestion/${/[a-z0-9]/.test(first) ? first : "x"}/${encodeURIComponent(trimmed)}.json`;
}
function kindFrom(qid, q) {
	const blob = `${qid ?? ""} ${q ?? ""}`.toLowerCase();
	if (blob.includes("series") || blob.includes("mini")) return "series";
	if (blob.includes("movie") || blob.includes("feature") || blob.includes("short") || blob.includes("video")) return "movie";
	return "other";
}
function thumb(url) {
	if (!url || !url.startsWith("http")) return null;
	if (url.includes("._V1_")) return url.replace(/\._V1_.*$/, "._V1_UX240_.jpg");
	return url;
}
function asPlot(value) {
	if (typeof value !== "string") return "";
	return value.replace(/\s+/g, " ").trim().slice(0, 600);
}
function asYear(value) {
	if (typeof value === "number" && Number.isFinite(value)) return String(Math.trunc(value));
	if (typeof value === "string") {
		const trimmed = value.trim();
		if (trimmed && trimmed.toLowerCase() !== "null") return trimmed;
	}
	return "";
}
function parseRating(value) {
	const num = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
	if (!Number.isFinite(num) || num <= 0 || num > 10) return null;
	return Math.round(num * 10) / 10;
}
function metahub(id, size) {
	return `https://images.metahub.space/poster/${size}/${id}/img`;
}
async function fetchSuggestions(query) {
	const key = query.trim().toLowerCase();
	const cached = cache.get(key);
	if (cached && Date.now() - cached.at < CACHE_MS) return cached.hits;
	const response = await fetch(suggestUrl(key), {
		headers: {
			accept: "application/json",
			"user-agent": "Mozilla/5.0 HouseLights/1.0"
		},
		signal: AbortSignal.timeout(8e3)
	});
	if (!response.ok) throw new Error("IMDb search is unavailable.");
	const json = await response.json();
	const hits = (Array.isArray(json.d) ? json.d : []).filter((item) => typeof item.id === "string" && item.id.startsWith("tt") && item.l).slice(0, 12).map((item, index) => {
		const name = item.l.trim();
		const kind = kindFrom(item.qid, item.q);
		return {
			id: item.id,
			name,
			year: asYear(item.yr) || asYear(item.y),
			kind,
			kindLabel: item.q?.trim() || (kind === "series" ? "series" : "title"),
			poster: thumb(item.i?.imageUrl),
			cast: item.s?.trim() || null,
			score: fuzzyScore(key, name) + Math.max(0, 8 - index)
		};
	}).sort((a, b) => b.score - a.score).slice(0, 8);
	cache.set(key, {
		at: Date.now(),
		hits
	});
	return hits;
}
async function fetchCinemeta(kind, id) {
	const response = await fetch(`https://v3-cinemeta.strem.io/meta/${kind}/${id}.json`, {
		headers: {
			accept: "application/json",
			"user-agent": "HouseLights/1.0"
		},
		signal: AbortSignal.timeout(8e3)
	});
	if (!response.ok) return null;
	const meta = (await response.json()).meta;
	if (!meta || !meta.name && !meta.imdbRating && !meta.year) return null;
	return meta;
}
var searchImdb_createServerFn_handler = createServerRpc({
	id: "e66f73a74d68baccf42069e863c8667757405cc797050024dfe3263ca4ebc80c",
	name: "searchImdb",
	filename: "src/lib/imdb.functions.ts"
}, (opts) => searchImdb.__executeServer(opts));
var searchImdb = createServerFn({ method: "GET" }).validator((input) => {
	const q = String(input?.q ?? "").trim();
	if (q.length < 2 || q.length > 80) throw new Error("Type at least 2 characters.");
	return { q };
}).handler(searchImdb_createServerFn_handler, async ({ data }) => {
	try {
		return {
			ok: true,
			hits: await fetchSuggestions(data.q)
		};
	} catch {
		return {
			ok: false,
			error: "IMDb search is unreachable right now."
		};
	}
});
var lookupImdb_createServerFn_handler = createServerRpc({
	id: "2762fed2a9dd9b15f0bd7aa0b1bcd6537c492e3c82add540880dc7b3b36ca08d",
	name: "lookupImdb",
	filename: "src/lib/imdb.functions.ts"
}, (opts) => lookupImdb.__executeServer(opts));
var lookupImdb = createServerFn({ method: "GET" }).validator((input) => {
	const id = String(input?.id ?? "");
	if (!/^tt\d{5,10}$/.test(id)) throw new Error("That is not an IMDb title.");
	return {
		id,
		kind: input?.kind === "series" || input?.kind === "movie" ? input.kind : "other",
		nameHint: String(input?.nameHint ?? "").slice(0, 180),
		yearHint: String(input?.yearHint ?? "").slice(0, 40),
		posterHint: input?.posterHint && String(input.posterHint).startsWith("http") ? String(input.posterHint) : null
	};
}).handler(lookupImdb_createServerFn_handler, async ({ data }) => {
	const order = data.kind === "series" ? ["series", "movie"] : ["movie", "series"];
	let meta = null;
	let resolved = order[0];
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
	if (!meta && !data.nameHint) return {
		ok: false,
		error: "Couldn't pull that title from IMDb."
	};
	const genres = Array.isArray(meta?.genres) ? meta.genres : Array.isArray(meta?.genre) ? meta.genre : [];
	const amazon = data.posterHint;
	return {
		ok: true,
		title: {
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
			country: typeof meta?.country === "string" ? meta.country : ""
		}
	};
});
export { lookupImdb_createServerFn_handler, searchImdb_createServerFn_handler };
