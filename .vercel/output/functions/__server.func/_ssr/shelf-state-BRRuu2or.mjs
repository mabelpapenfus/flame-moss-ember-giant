// node_modules/.nitro/vite/services/ssr/assets/shelf-state-BRRuu2or.js
var STARTER_SOURCES = [
	{
		id: "src-newprimewire",
		label: "New Primewire",
		url: "https://newprimewire.org/"
	},
	{
		id: "src-streamx",
		label: "StreamX",
		url: "https://streamxtv.tech/"
	},
	{
		id: "src-hdtoday",
		label: "HD Today",
		url: "https://hdtoday.one/"
	},
	{
		id: "src-mainstream",
		label: "Mainstream",
		url: "https://mainstream.live/"
	},
	{
		id: "src-yesmovies",
		label: "YesMovies",
		url: "https://ww2.yesmovies.ag/"
	},
	{
		id: "src-animekai",
		label: "AnimeKai",
		url: "https://flixnet.site/animekai/"
	},
	{
		id: "src-kaa",
		label: "Kaa",
		url: "https://kaa.lt/"
	}
];
var SHELVES = /* @__PURE__ */ new Set([
	"shows",
	"movies",
	"anime",
	"cartoons"
]);
function isStatus(value) {
	return value === "queue" || value === "watching" || value === "seen";
}
function isCustom(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return typeof item.id === "string" && typeof item.name === "string" && typeof item.shelf === "string" && SHELVES.has(item.shelf) && (item.rating == null || typeof item.rating === "number");
}
function isSource(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return typeof item.id === "string" && typeof item.label === "string" && typeof item.url === "string" && item.url.startsWith("http");
}
function parseShelf(value) {
	const parsed = value && typeof value === "object" ? value : {};
	const status = {};
	if (parsed.status && typeof parsed.status === "object") {
		for (const [id, entry] of Object.entries(parsed.status)) if (isStatus(entry)) status[id] = entry;
	}
	const notes = {};
	if (parsed.notes && typeof parsed.notes === "object") {
		for (const [id, entry] of Object.entries(parsed.notes)) if (typeof entry === "string") notes[id] = entry.slice(0, 500);
	}
	const stars = {};
	if (parsed.stars && typeof parsed.stars === "object") {
		for (const [id, entry] of Object.entries(parsed.stars)) if (typeof entry === "number" && entry >= .5 && entry <= 5) stars[id] = Math.round(entry * 2) / 2;
	}
	const sources = Array.isArray(parsed.sources) ? parsed.sources.filter(isSource).slice(0, 80).map((item) => ({
		id: item.id.slice(0, 80),
		label: item.label.trim().slice(0, 80) || item.url,
		url: item.url.trim().slice(0, 300)
	})) : [];
	const view = parsed.view === "posters" || parsed.view === "sources" ? parsed.view : "program";
	return {
		status,
		notes,
		stars,
		pinnedId: typeof parsed.pinnedId === "string" ? parsed.pinnedId : null,
		custom: Array.isArray(parsed.custom) ? parsed.custom.filter(isCustom).map((item) => ({
			...item,
			custom: true,
			plot: typeof item.plot === "string" ? item.plot.slice(0, 600) : null
		})) : [],
		removed: Array.isArray(parsed.removed) ? parsed.removed.filter((id) => typeof id === "string") : [],
		hideSeen: Boolean(parsed.hideSeen),
		view,
		sources,
		sourcesReady: parsed.sourcesReady === true || sources.length > 0
	};
}
/** Personal marks, custom titles, and removals — not the shared starter links. */
function shelfHasMarks(state) {
	return Object.keys(state.status).length > 0 || Object.keys(state.notes).length > 0 || Object.keys(state.stars).length > 0 || state.custom.length > 0 || state.removed.length > 0 || state.pinnedId != null;
}
export { parseShelf as n, shelfHasMarks as r, STARTER_SOURCES as t };
