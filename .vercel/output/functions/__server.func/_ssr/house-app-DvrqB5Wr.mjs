import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ExternalLink, a as Shuffle, c as Pin, d as Link2, f as LayoutGrid, g as EyeOff, h as Eye, i as Star, l as Pencil, m as Files, o as Search, p as LayoutList, r as Trash2, s as Plus, t as X, u as LoaderCircle, v as Copy, y as Clapperboard } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as getAccount, l as useCurrentUserState, r as createSsrRpc } from "./use-current-user-1ic3vAC_.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-DmTr9EvD.mjs";
import { n as parseShelf, r as shelfHasMarks, t as STARTER_SOURCES } from "./shelf-state-BRRuu2or.mjs";
import { t as fuzzyScore } from "./fuzzy-B_yB3CkW.mjs";
import { n as RedirectToSignIn, t as ImageZoom } from "./gates-CHT_VmeE.mjs";
import { n as sourceLabel, t as canonicalSourceUrl } from "./source-url-DfOTpd5Q.mjs";
// node_modules/.nitro/vite/services/ssr/assets/house-app-DvrqB5Wr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SHELVES = [
	{
		id: "shows",
		label: "Shows"
	},
	{
		id: "movies",
		label: "Movies"
	},
	{
		id: "anime",
		label: "Anime"
	},
	{
		id: "cartoons",
		label: "Cartoons"
	}
];
var SEED = [
	{
		id: "tt0264235",
		name: "Curb Your Enthusiasm",
		shelf: "shows",
		year: "2000–2024",
		rating: 8.8,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0412142",
		name: "House",
		shelf: "shows",
		year: "2004–2012",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt4574334",
		name: "Stranger Things",
		shelf: "shows",
		year: "2016–2025",
		rating: 8.6,
		badge: null,
		kind: "series"
	},
	{
		id: "tt2149175",
		name: "The Americans",
		shelf: "shows",
		year: "2013–2018",
		rating: 8.4,
		badge: null,
		kind: "series"
	},
	{
		id: "tt14688458",
		name: "Silo",
		shelf: "shows",
		year: "2023–",
		rating: 8.1,
		badge: null,
		kind: "series"
	},
	{
		id: "tt33332385",
		name: "Widow's Bay",
		shelf: "shows",
		year: "2026–",
		rating: 8,
		badge: null,
		kind: "series"
	},
	{
		id: "tt9140560",
		name: "WandaVision",
		shelf: "shows",
		year: "2021",
		rating: 7.9,
		badge: null,
		kind: "series"
	},
	{
		id: "tt26545992",
		name: "Lanterns",
		shelf: "shows",
		year: "2026–",
		rating: 7.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0804484",
		name: "Isaac Asimov's Foundation",
		shelf: "shows",
		year: "2021–",
		rating: 7.6,
		badge: null,
		kind: "series"
	},
	{
		id: "tt11041332",
		name: "Yellowjackets",
		shelf: "shows",
		year: "2021–",
		rating: 7.6,
		badge: null,
		kind: "series"
	},
	{
		id: "tt2342499",
		name: "Below Deck",
		shelf: "shows",
		year: "2013–",
		rating: 7.5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0418372",
		name: "The Block",
		shelf: "shows",
		year: "2003–",
		rating: 6.4,
		badge: null,
		kind: "series"
	},
	{
		id: "tt3868860",
		name: "MAFS",
		shelf: "shows",
		year: "2014–",
		rating: 6.2,
		badge: null,
		kind: "series"
	},
	{
		id: "tt3469050",
		name: "90 Day Fiancé",
		shelf: "shows",
		year: "2014–",
		rating: 5.5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt44877899",
		name: "Outside",
		shelf: "shows",
		year: "2026–",
		rating: 5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0317248",
		name: "City of God",
		shelf: "movies",
		year: "2002",
		rating: 8.6,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0034583",
		name: "Casablanca",
		shelf: "movies",
		year: "1942",
		rating: 8.5,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0082971",
		name: "Indiana Jones",
		shelf: "movies",
		year: "1981",
		rating: 8.4,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0056172",
		name: "Lawrence of Arabia",
		shelf: "movies",
		year: "1962",
		rating: 8.3,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0053291",
		name: "Some Like It Hot",
		shelf: "movies",
		year: "1959",
		rating: 8.2,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt29623480",
		name: "The Wild Robot",
		shelf: "movies",
		year: "2024",
		rating: 8.2,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0083658",
		name: "Blade Runner",
		shelf: "movies",
		year: "1982",
		rating: 8.1,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt2015381",
		name: "Guardians of the Galaxy",
		shelf: "movies",
		year: "2014",
		rating: 8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt1856101",
		name: "Blade Runner 2049",
		shelf: "movies",
		year: "2017",
		rating: 8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0088846",
		name: "Brazil",
		shelf: "movies",
		year: "1985",
		rating: 7.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt1136608",
		name: "District 9",
		shelf: "movies",
		year: "2009",
		rating: 7.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0088258",
		name: "This Is Spinal Tap",
		shelf: "movies",
		year: "1984",
		rating: 7.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt14230458",
		name: "Poor Things",
		shelf: "movies",
		year: "2023",
		rating: 7.8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt9412652",
		name: "The Story of Everything",
		shelf: "movies",
		year: "2022",
		rating: 7.8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0053472",
		name: "Breathless",
		shelf: "movies",
		year: "1960",
		rating: 7.7,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0151804",
		name: "Office Space",
		shelf: "movies",
		year: "1999",
		rating: 7.6,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0119116",
		name: "Fifth Element",
		shelf: "movies",
		year: "1997",
		rating: 7.6,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0343818",
		name: "iRobot",
		shelf: "movies",
		year: "2004",
		rating: 7.1,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0942385",
		name: "Tropic Thunder",
		shelf: "movies",
		year: "2008",
		rating: 7.1,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0134847",
		name: "Pitch Black",
		shelf: "movies",
		year: "2000",
		rating: 7,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0104558",
		name: "Super Cop",
		shelf: "movies",
		year: "1992",
		rating: 6.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0113326",
		name: "Rumble in the Bronx",
		shelf: "movies",
		year: "1995",
		rating: 6.7,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0117509",
		name: "Romeo and Juliet",
		shelf: "movies",
		year: "1996",
		rating: 6.7,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0296572",
		name: "Chronicles of Riddick",
		shelf: "movies",
		year: "2004",
		rating: 6.6,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt1645170",
		name: "The Dictator",
		shelf: "movies",
		year: "2012",
		rating: 6.4,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt2239822",
		name: "Valerian and the City of a Thousand Planets",
		shelf: "movies",
		year: "2017",
		rating: 6.4,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0255798",
		name: "The Animal",
		shelf: "movies",
		year: "2001",
		rating: 4.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt14205554",
		name: "K-pop Demon Hunters",
		shelf: "movies",
		year: "2025",
		rating: 7.4,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt2056785",
		name: "Wildwood",
		shelf: "movies",
		year: "2026",
		rating: null,
		badge: "soon",
		kind: "movie"
	},
	{
		id: "tt34890576",
		name: "Clayface",
		shelf: "movies",
		year: "2026",
		rating: null,
		badge: "soon",
		kind: "movie"
	},
	{
		id: "tt32295571",
		name: "Samebrain",
		shelf: "movies",
		year: "",
		rating: null,
		badge: "new",
		kind: "movie"
	},
	{
		id: "tt2560140",
		name: "Attack on Titan",
		shelf: "anime",
		year: "2013–2023",
		rating: 9.1,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0213338",
		name: "Cowboy Bebop",
		shelf: "anime",
		year: "1998–1999",
		rating: 8.9,
		badge: null,
		kind: "series"
	},
	{
		id: "tt22248376",
		name: "Frieren: Beyond Journey's End",
		shelf: "anime",
		year: "2023–",
		rating: 8.9,
		badge: null,
		kind: "series"
	},
	{
		id: "tt12590266",
		name: "Cyberpunk: Edgerunners",
		shelf: "anime",
		year: "2022",
		rating: 8.3,
		badge: null,
		kind: "series"
	},
	{
		id: "tt30217403",
		name: "Dandadan",
		shelf: "anime",
		year: "2024–",
		rating: 8.3,
		badge: null,
		kind: "series"
	},
	{
		id: "tt13851958",
		name: "Vivy: Fluorite Eye's Song",
		shelf: "anime",
		year: "2021",
		rating: 8.2,
		badge: null,
		kind: "series"
	},
	{
		id: "tt15765670",
		name: "My Dress-Up Darling",
		shelf: "anime",
		year: "2022–2025",
		rating: 8,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0962826",
		name: "Black Lagoon",
		shelf: "anime",
		year: "2006",
		rating: 8,
		badge: null,
		kind: "series"
	},
	{
		id: "tt3114390",
		name: "Kill la Kill",
		shelf: "anime",
		year: "2013–2014",
		rating: 8,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0113568",
		name: "Ghost in the Shell",
		shelf: "anime",
		year: "1995",
		rating: 7.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt1324968",
		name: "Michiko & Hatchin",
		shelf: "anime",
		year: "2008–2009",
		rating: 7.8,
		badge: null,
		kind: "series"
	},
	{
		id: "tt21929358",
		name: "Akiba Maid War",
		shelf: "anime",
		year: "2022",
		rating: 7.6,
		badge: null,
		kind: "series"
	},
	{
		id: "tt2230051",
		name: "High School DxD",
		shelf: "anime",
		year: "2012–2018",
		rating: 7.4,
		badge: null,
		kind: "series"
	},
	{
		id: "tt9193770",
		name: "Isekai Quartet",
		shelf: "anime",
		year: "2019–",
		rating: 7.3,
		badge: null,
		kind: "series"
	},
	{
		id: "tt7865090",
		name: "Darling in the Franxx",
		shelf: "anime",
		year: "2018",
		rating: 7.2,
		badge: null,
		kind: "series"
	},
	{
		id: "tt14153236",
		name: "Terminator Zero",
		shelf: "anime",
		year: "2024",
		rating: 7.1,
		badge: null,
		kind: "series"
	},
	{
		id: "tt2861424",
		name: "Rick and Morty",
		shelf: "cartoons",
		year: "2013–",
		rating: 9.1,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0096697",
		name: "The Simpsons",
		shelf: "cartoons",
		year: "1989–",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0121955",
		name: "South Park",
		shelf: "cartoons",
		year: "1997–",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt13309742",
		name: "Blue Eye Samurai",
		shelf: "cartoons",
		year: "2023–",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0149460",
		name: "Futurama",
		shelf: "cartoons",
		year: "1999–",
		rating: 8.5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt8101850",
		name: "Undone",
		shelf: "cartoons",
		year: "2019–2022",
		rating: 8.2,
		badge: null,
		kind: "series"
	},
	{
		id: "tt6317068",
		name: "Final Space",
		shelf: "cartoons",
		year: "2018–2021",
		rating: 8.1,
		badge: null,
		kind: "series"
	},
	{
		id: "tt8910922",
		name: "Solar Opposites",
		shelf: "cartoons",
		year: "2020–2025",
		rating: 7.9,
		badge: null,
		kind: "series"
	},
	{
		id: "tt10231312",
		name: "Inside Job",
		shelf: "cartoons",
		year: "2021–2022",
		rating: 7.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0118375",
		name: "King of the Hill",
		shelf: "cartoons",
		year: "1997–",
		rating: 7.5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0397306",
		name: "American Dad!",
		shelf: "cartoons",
		year: "2005–",
		rating: 7.4,
		badge: null,
		kind: "series"
	},
	{
		id: "tt5363918",
		name: "Disenchantment",
		shelf: "cartoons",
		year: "2018–2023",
		rating: 7.2,
		badge: null,
		kind: "series"
	},
	{
		id: "tt37692332",
		name: "President Curtis",
		shelf: "cartoons",
		year: "2026–",
		rating: 7.1,
		badge: null,
		kind: "series"
	}
];
var SEED_ORDER = new Map(SEED.map((title, index) => [title.id, index]));
var NO_POSTER = /* @__PURE__ */ new Set(["tt32295571"]);
function posterSrc(id, size = "small") {
	if (!/^tt\d{5,10}$/.test(id) || NO_POSTER.has(id)) return null;
	return `https://images.metahub.space/poster/${size}/${id}/img`;
}
function largestPosters(id, extras = []) {
	return [
		posterSrc(id, "large"),
		posterSrc(id, "medium"),
		posterSrc(id, "small"),
		...extras
	].filter((item, index, all) => Boolean(item) && all.indexOf(item) === index);
}
function imdbUrl(id) {
	return `https://www.imdb.com/title/${id}/`;
}
function shelfLabel(shelf) {
	return SHELVES.find((item) => item.id === shelf)?.label ?? shelf;
}
function compareTitles(a, b) {
	if (a.rating == null && b.rating == null) return tieBreak(a, b);
	if (a.rating == null) return 1;
	if (b.rating == null) return -1;
	if (a.rating !== b.rating) return b.rating - a.rating;
	return tieBreak(a, b);
}
function tieBreak(a, b) {
	const ao = SEED_ORDER.get(a.id) ?? Number.MAX_SAFE_INTEGER;
	const bo = SEED_ORDER.get(b.id) ?? Number.MAX_SAFE_INTEGER;
	if (ao !== bo) return ao - bo;
	return a.name.localeCompare(b.name);
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/** A tight near-future shelf: tech, time, and the animation that sits beside it. */
var DEMO = [
	{
		id: "tt11280740",
		name: "Severance",
		shelf: "shows",
		year: "2022–",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt3230854",
		name: "The Expanse",
		shelf: "shows",
		year: "2015–2022",
		rating: 8.5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt2085059",
		name: "Black Mirror",
		shelf: "shows",
		year: "2011–",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt4158110",
		name: "Mr. Robot",
		shelf: "shows",
		year: "2015–2019",
		rating: 8.5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt5753856",
		name: "Dark",
		shelf: "shows",
		year: "2017–2020",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt8134186",
		name: "Devs",
		shelf: "shows",
		year: "2020",
		rating: 7.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0133093",
		name: "The Matrix",
		shelf: "movies",
		year: "1999",
		rating: 8.7,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt1856101",
		name: "Blade Runner 2049",
		shelf: "movies",
		year: "2017",
		rating: 8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0470752",
		name: "Ex Machina",
		shelf: "movies",
		year: "2014",
		rating: 7.7,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt2543164",
		name: "Arrival",
		shelf: "movies",
		year: "2016",
		rating: 7.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt1798709",
		name: "Her",
		shelf: "movies",
		year: "2013",
		rating: 8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0206634",
		name: "Children of Men",
		shelf: "movies",
		year: "2006",
		rating: 7.9,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt0213338",
		name: "Cowboy Bebop",
		shelf: "anime",
		year: "1998–1999",
		rating: 8.9,
		badge: null,
		kind: "series"
	},
	{
		id: "tt1910272",
		name: "Steins;Gate",
		shelf: "anime",
		year: "2011–",
		rating: 8.8,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0113568",
		name: "Ghost in the Shell",
		shelf: "anime",
		year: "1995",
		rating: 8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt2379308",
		name: "Psycho-Pass",
		shelf: "anime",
		year: "2012–",
		rating: 8.2,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0094625",
		name: "Akira",
		shelf: "anime",
		year: "1988",
		rating: 8,
		badge: null,
		kind: "movie"
	},
	{
		id: "tt12590266",
		name: "Cyberpunk: Edgerunners",
		shelf: "anime",
		year: "2022",
		rating: 8.3,
		badge: null,
		kind: "series"
	},
	{
		id: "tt2861424",
		name: "Rick and Morty",
		shelf: "cartoons",
		year: "2013–",
		rating: 9.1,
		badge: null,
		kind: "series"
	},
	{
		id: "tt0149460",
		name: "Futurama",
		shelf: "cartoons",
		year: "1999–",
		rating: 8.5,
		badge: null,
		kind: "series"
	},
	{
		id: "tt11126994",
		name: "Arcane",
		shelf: "cartoons",
		year: "2021–",
		rating: 9,
		badge: null,
		kind: "series"
	},
	{
		id: "tt9561862",
		name: "Love, Death & Robots",
		shelf: "cartoons",
		year: "2019–",
		rating: 8.4,
		badge: null,
		kind: "series"
	},
	{
		id: "tt6741278",
		name: "Invincible",
		shelf: "cartoons",
		year: "2021–",
		rating: 8.7,
		badge: null,
		kind: "series"
	},
	{
		id: "tt21096220",
		name: "Scavengers Reign",
		shelf: "cartoons",
		year: "2023",
		rating: 8.2,
		badge: null,
		kind: "series"
	}
];
var loadShelf = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("99a3c7d52991cc98122f26ecdfd169915273167a6152c6e1800b1dffd69ba477"));
var saveShelf = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parseShelf(input)).handler(createSsrRpc("15e97825caf7047eba9ae0f203eac979b10be57bf56a9d13f9f2c74dff279a32"));
var STORAGE_KEY = "house-lights-v1";
var EMPTY = {
	status: {},
	notes: {},
	stars: {},
	pinnedId: null,
	custom: [],
	removed: [],
	hideSeen: false,
	view: "program",
	sources: [],
	sourcesReady: false
};
function withSources(state) {
	if (state.sourcesReady) return state;
	return {
		...state,
		sources: STARTER_SOURCES,
		sourcesReady: true
	};
}
function nextStatus(status) {
	if (status === "queue") return "watching";
	if (status === "watching") return "seen";
	return "queue";
}
function statusLabel(status) {
	if (status === "queue") return "Queue";
	if (status === "watching") return "Watching";
	return "Seen";
}
function rememberedShelf() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = parseShelf(JSON.parse(raw));
		return shelfHasMarks(parsed) ? parsed : null;
	} catch {
		return null;
	}
}
function useHouse(options) {
	const demo = options?.demo === true;
	const [data, setData] = (0, import_react.useState)(EMPTY);
	const [library, setLibrary] = (0, import_react.useState)("own");
	const [ready, setReady] = (0, import_react.useState)(false);
	const [canSave, setCanSave] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (demo) {
			setLibrary("house");
			setData(withSources(EMPTY));
			setCanSave(false);
			setReady(true);
			return;
		}
		let cancel = false;
		(async () => {
			try {
				const remote = await loadShelf();
				if (cancel) return;
				setLibrary(remote.library);
				const remembered = remote.library === "house" ? rememberedShelf() : null;
				if (remote.state && (shelfHasMarks(remote.state) || !remembered)) setData(withSources(remote.state));
				else if (remembered) {
					const imported = withSources(remembered);
					setData(imported);
					await saveShelf({ data: imported });
					localStorage.removeItem(STORAGE_KEY);
				} else setData(withSources(remote.state ?? EMPTY));
				if (!cancel) setCanSave(true);
			} catch {
				if (!cancel) setCanSave(false);
			}
			if (!cancel) setReady(true);
		})();
		return () => {
			cancel = true;
		};
	}, [demo]);
	(0, import_react.useEffect)(() => {
		if (!ready || !canSave) return;
		const handle = setTimeout(() => {
			saveShelf({ data }).catch(() => {});
		}, 400);
		return () => clearTimeout(handle);
	}, [
		data,
		ready,
		canSave
	]);
	const titles = (0, import_react.useMemo)(() => {
		if (demo) return DEMO;
		const seedIds = new Set(SEED.map((item) => item.id));
		const removed = new Set(data.removed);
		const custom = data.custom.filter((item) => !removed.has(item.id) && (library === "own" || !seedIds.has(item.id)));
		return [...library === "house" ? SEED.filter((item) => !removed.has(item.id)) : [], ...custom];
	}, [
		demo,
		data.custom,
		data.removed,
		library
	]);
	function statusOf(id) {
		return data.status[id] ?? "queue";
	}
	function setStatus(id, status) {
		setData((current) => {
			const next = {
				...current,
				status: {
					...current.status,
					[id]: status
				}
			};
			if (status === "seen" && current.pinnedId === id) next.pinnedId = null;
			return next;
		});
	}
	return {
		ready,
		library,
		titles,
		counts: (0, import_react.useMemo)(() => {
			const tally = {
				queue: 0,
				watching: 0,
				seen: 0
			};
			for (const title of titles) tally[data.status[title.id] ?? "queue"] += 1;
			return tally;
		}, [titles, data.status]),
		notes: data.notes,
		starsOf(id) {
			return data.stars[id] ?? 0;
		},
		pinnedId: data.pinnedId,
		hideSeen: data.hideSeen,
		view: data.view,
		customIds: (0, import_react.useMemo)(() => new Set(data.custom.map((item) => item.id)), [data.custom]),
		statusOf,
		setStatus,
		cycleStatus(id) {
			setStatus(id, nextStatus(statusOf(id)));
		},
		setNote(id, note) {
			setData((current) => ({
				...current,
				notes: {
					...current.notes,
					[id]: note.slice(0, 500)
				}
			}));
		},
		setStars(id, value) {
			setData((current) => {
				const stars = { ...current.stars };
				const stepped = Math.round(value * 2) / 2;
				if (stepped >= .5 && stepped <= 5) stars[id] = stepped;
				else delete stars[id];
				return {
					...current,
					stars
				};
			});
		},
		pin(id) {
			setData((current) => ({
				...current,
				pinnedId: current.pinnedId === id ? null : id
			}));
		},
		setPinned(id) {
			setData((current) => ({
				...current,
				pinnedId: id
			}));
		},
		setHideSeen(hideSeen) {
			setData((current) => ({
				...current,
				hideSeen
			}));
		},
		setView(view) {
			setData((current) => ({
				...current,
				view
			}));
		},
		addCustom(title) {
			setData((current) => {
				const removed = current.removed.filter((id) => id !== title.id);
				const blockedBySeed = library === "house" && SEED.some((item) => item.id === title.id);
				if (current.custom.some((item) => item.id === title.id) || blockedBySeed) return {
					...current,
					removed
				};
				return {
					...current,
					removed,
					custom: [...current.custom, {
						...title,
						custom: true
					}]
				};
			});
		},
		erase(id) {
			setData((current) => {
				const status = { ...current.status };
				const notes = { ...current.notes };
				const stars = { ...current.stars };
				delete status[id];
				delete notes[id];
				delete stars[id];
				return {
					...current,
					removed: current.removed.includes(id) ? current.removed : [...current.removed, id],
					custom: current.custom.filter((item) => item.id !== id),
					status,
					notes,
					stars,
					pinnedId: current.pinnedId === id ? null : current.pinnedId
				};
			});
		},
		sources: data.sources,
		addSource(label, url) {
			const id = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `src-${Date.now()}`;
			setData((current) => ({
				...current,
				sourcesReady: true,
				sources: [...current.sources, {
					id,
					label: label.trim().slice(0, 80) || url,
					url
				}]
			}));
		},
		updateSource(id, label, url) {
			setData((current) => ({
				...current,
				sources: current.sources.map((item) => item.id === id ? {
					...item,
					label: label.trim().slice(0, 80) || url,
					url
				} : item)
			}));
		},
		duplicateSource(id) {
			setData((current) => {
				const index = current.sources.findIndex((item) => item.id === id);
				const item = current.sources[index];
				if (!item) return current;
				const copyId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `src-${Date.now()}`;
				const copy = {
					...item,
					id: copyId,
					label: `${item.label} copy`.slice(0, 80)
				};
				const sources = [...current.sources];
				sources.splice(index + 1, 0, copy);
				return {
					...current,
					sources
				};
			});
		},
		removeSource(id) {
			setData((current) => ({
				...current,
				sourcesReady: true,
				sources: current.sources.filter((item) => item.id !== id)
			}));
		}
	};
}
var searchImdb = createServerFn({ method: "GET" }).validator((input) => {
	const q = String(input?.q ?? "").trim();
	if (q.length < 2 || q.length > 80) throw new Error("Type at least 2 characters.");
	return { q };
}).handler(createSsrRpc("e66f73a74d68baccf42069e863c8667757405cc797050024dfe3263ca4ebc80c"));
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
}).handler(createSsrRpc("2762fed2a9dd9b15f0bd7aa0b1bcd6537c492e3c82add540880dc7b3b36ca08d"));
function FilmMark({ name }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 bg-surface-2",
		title: name,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 96",
			className: "h-full w-full",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "64",
					height: "96",
					fill: "var(--color-surface-2)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "10",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "22",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "34",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "46",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "58",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "70",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "57",
					y: "10",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "57",
					y: "22",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "57",
					y: "34",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "57",
					y: "46",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "57",
					y: "58",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "57",
					y: "70",
					width: "4",
					height: "5",
					rx: "0.6",
					fill: "var(--color-violet)",
					opacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "16",
					width: "36",
					height: "22",
					rx: "2",
					fill: "var(--color-bg)",
					stroke: "var(--color-pink)",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 40 L20 62 L44 62 Z",
					fill: "var(--color-pink)",
					opacity: "0.18"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "32",
					cy: "66",
					r: "4.2",
					fill: "var(--color-fg)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M21 86c1.6-9 6.4-13 11-13s9.4 4 11 13v4H21z",
					fill: "var(--color-fg)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M16 90h32",
					stroke: "var(--color-violet)",
					strokeWidth: "1.4",
					strokeLinecap: "round"
				})
			]
		})
	});
}
function Poster({ id, name, src, fallback, className, onExpand, onPress, expandHint = false }) {
	const chain = [
		src,
		fallback,
		posterSrc(id, "small"),
		posterSrc(id, "medium")
	].filter((item, index, all) => Boolean(item) && all.indexOf(item) === index);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [loadedSrc, setLoadedSrc] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setIndex(0);
	}, [
		id,
		src,
		fallback
	]);
	const current = chain[index];
	const expandable = Boolean(current && loadedSrc === current && onExpand);
	const activate = onPress ?? (expandable ? onExpand : void 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("relative aspect-poster overflow-hidden bg-surface-2", className),
		children: [
			current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: current,
				alt: "",
				referrerPolicy: "no-referrer",
				className: "absolute inset-0 h-full w-full object-cover",
				onLoad: () => setLoadedSrc(current),
				onError: () => {
					setLoadedSrc(null);
					setIndex((value) => value + 1);
				}
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilmMark, { name }),
			activate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: activate,
				"aria-label": onPress ? `Open details for ${name}` : `View larger poster for ${name}`,
				className: "absolute inset-0 cursor-pointer"
			}) : null,
			expandable && expandHint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onExpand,
				"aria-label": `Expand ${name} poster`,
				className: "absolute right-1 bottom-1 z-10 size-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/expand-hint.png",
					alt: "",
					className: "size-full"
				})
			}) : null
		]
	});
}
var EMPTY_DRAFT = (shelf) => ({
	id: null,
	name: "",
	year: "",
	rating: "",
	imdbUrl: "",
	poster: null,
	posterLarge: null,
	posterAlt: null,
	plot: "",
	kind: "movie",
	shelf,
	filled: false
});
function parseRating(value) {
	const trimmed = value.trim();
	if (!trimmed) return null;
	const num = Number(trimmed);
	if (!Number.isFinite(num) || num < 0 || num > 10) return null;
	return Math.round(num * 10) / 10;
}
function guessShelf(title, preferred) {
	if (preferred !== "all") return preferred;
	const genres = title.genres.map((genre) => genre.toLowerCase());
	const animated = genres.includes("animation") || genres.includes("anime");
	const japan = title.country.toLowerCase().includes("japan");
	if (animated && (japan || genres.includes("anime"))) return "anime";
	if (animated) return "cartoons";
	return title.kind === "movie" ? "movies" : "shows";
}
function AddTitle({ open, preferredShelf, existing, onClose, onAdd, onOpenExisting }) {
	const titleId = (0, import_react.useId)();
	const listId = (0, import_react.useId)();
	const rootRef = (0, import_react.useRef)(null);
	const seq = (0, import_react.useRef)(0);
	const lockQuery = (0, import_react.useRef)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [draft, setDraft] = (0, import_react.useState)(EMPTY_DRAFT(preferredShelf === "all" ? "movies" : preferredShelf));
	const [hits, setHits] = (0, import_react.useState)([]);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const [lookupBusy, setLookupBusy] = (0, import_react.useState)(false);
	const [listOpen, setListOpen] = (0, import_react.useState)(false);
	const [highlight, setHighlight] = (0, import_react.useState)(0);
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [filledKey, setFilledKey] = (0, import_react.useState)(0);
	const [allowManual, setAllowManual] = (0, import_react.useState)(false);
	const existingIds = (0, import_react.useMemo)(() => new Set(existing.map((item) => item.id)), [existing]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const shelf = preferredShelf === "all" ? "movies" : preferredShelf;
		setQuery("");
		setDraft(EMPTY_DRAFT(shelf));
		setHits([]);
		setMessage("");
		setError("");
		setListOpen(false);
		setFilledKey(0);
		setAllowManual(false);
	}, [open, preferredShelf]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		if (lockQuery.current) {
			lockQuery.current = false;
			return;
		}
		const q = query.trim();
		if (q.length < 2) {
			setHits([]);
			setSearching(false);
			return;
		}
		const handle = window.setTimeout(() => {
			const ticket = ++seq.current;
			setSearching(true);
			searchImdb({ data: { q } }).then((result) => {
				if (ticket !== seq.current) return;
				if (result.ok) {
					setHits(result.hits);
					setError("");
					setListOpen(true);
					setHighlight(0);
				} else {
					setHits([]);
					setError(result.error);
				}
			}).catch(() => {
				if (ticket !== seq.current) return;
				setHits([]);
				setError("IMDb search is unreachable right now.");
			}).finally(() => {
				if (ticket === seq.current) setSearching(false);
			});
		}, 220);
		return () => window.clearTimeout(handle);
	}, [query, open]);
	(0, import_react.useEffect)(() => {
		if (!listOpen) return;
		const onPointer = (event) => {
			if (!rootRef.current?.contains(event.target)) setListOpen(false);
		};
		window.addEventListener("pointerdown", onPointer);
		return () => window.removeEventListener("pointerdown", onPointer);
	}, [listOpen]);
	const localHits = (0, import_react.useMemo)(() => {
		const q = query.trim();
		if (q.length < 2) return [];
		return existing.map((item) => ({
			item,
			score: fuzzyScore(q, item.name)
		})).filter((item) => item.score >= 58).sort((a, b) => b.score - a.score).slice(0, 3);
	}, [existing, query]);
	const remoteHits = hits.filter((hit) => !localHits.some((local) => local.item.id === hit.id));
	const optionCount = localHits.length + remoteHits.length;
	async function applyHit(hit) {
		if (existingIds.has(hit.id)) {
			onOpenExisting(hit.id);
			onClose();
			return;
		}
		lockQuery.current = true;
		seq.current += 1;
		setQuery(hit.name);
		setListOpen(false);
		setLookupBusy(true);
		setMessage("");
		setError("");
		const result = await lookupImdb({ data: {
			id: hit.id,
			kind: hit.kind,
			nameHint: hit.name,
			yearHint: hit.year,
			posterHint: hit.poster
		} }).catch(() => ({
			ok: false,
			error: "Couldn't reach IMDb."
		}));
		setLookupBusy(false);
		if (!result.ok) {
			setDraft((current) => ({
				...current,
				id: hit.id,
				name: hit.name,
				year: hit.year,
				rating: "",
				imdbUrl: `https://www.imdb.com/title/${hit.id}/`,
				poster: hit.poster,
				posterLarge: null,
				posterAlt: hit.poster,
				plot: "",
				kind: hit.kind === "series" ? "series" : "movie",
				filled: true
			}));
			setMessage("Year and the IMDb link came through together. The score didn't.");
			setFilledKey((value) => value + 1);
			return;
		}
		const title = result.title;
		setDraft((current) => ({
			...current,
			id: title.id,
			name: title.name,
			year: title.year,
			rating: title.rating == null ? "" : title.rating.toFixed(1),
			imdbUrl: title.imdbUrl,
			poster: title.poster,
			posterLarge: title.posterLarge,
			posterAlt: title.posterAlt,
			plot: title.plot,
			kind: title.kind,
			shelf: guessShelf(title, preferredShelf),
			filled: true
		}));
		setMessage(title.rating == null ? "Linked on IMDb. No public score yet, so it will show as New." : "Year, score, and IMDb link filled together.");
		setFilledKey((value) => value + 1);
	}
	async function resolveBest(name) {
		const result = await searchImdb({ data: { q: name } }).catch(() => null);
		if (!result || !result.ok || result.hits.length === 0) return null;
		const [best, second] = result.hits;
		if (!best) return null;
		const bestScore = fuzzyScore(name, best.name);
		const secondScore = second ? fuzzyScore(name, second.name) : 0;
		if (bestScore >= 72 && bestScore - secondScore >= 8) return best;
		if (bestScore >= 90) return best;
		return null;
	}
	async function onSubmit(event) {
		event.preventDefault();
		const name = (draft.name || query).trim();
		if (name.length < 1) {
			setError("Give it a title.");
			return;
		}
		if (draft.rating.trim() && parseRating(draft.rating) == null) {
			setError("Score needs to be a number from 0 to 10.");
			return;
		}
		let next = {
			...draft,
			name
		};
		if (!next.id) {
			setLookupBusy(true);
			const best = await resolveBest(name);
			if (!best) {
				setLookupBusy(false);
				if (!allowManual) {
					setAllowManual(true);
					setError("No close IMDb match. Submit again to add it with just the name.");
					return;
				}
			} else if (existingIds.has(best.id)) {
				setLookupBusy(false);
				setError("That title is already on a shelf.");
				onOpenExisting(best.id);
				return;
			} else {
				const looked = await lookupImdb({ data: {
					id: best.id,
					kind: best.kind,
					nameHint: best.name,
					yearHint: best.year,
					posterHint: best.poster
				} }).catch(() => null);
				setLookupBusy(false);
				if (looked && looked.ok) next = {
					...next,
					id: looked.title.id,
					name: looked.title.name,
					year: looked.title.year,
					rating: looked.title.rating == null ? "" : looked.title.rating.toFixed(1),
					imdbUrl: looked.title.imdbUrl,
					poster: looked.title.poster,
					posterLarge: looked.title.posterLarge,
					posterAlt: looked.title.posterAlt,
					plot: looked.title.plot,
					kind: looked.title.kind,
					shelf: guessShelf(looked.title, preferredShelf),
					filled: true
				};
				else next = {
					...next,
					id: best.id,
					name: best.name,
					year: best.year,
					imdbUrl: `https://www.imdb.com/title/${best.id}/`,
					poster: best.poster,
					posterAlt: best.poster,
					plot: "",
					kind: best.kind === "series" ? "series" : "movie",
					filled: true
				};
			}
		}
		if (next.id && existingIds.has(next.id)) {
			setError("That title is already on a shelf.");
			return;
		}
		const rating = parseRating(next.rating);
		onAdd({
			id: next.id ?? `local-${crypto.randomUUID()}`,
			name: next.name,
			shelf: next.shelf,
			year: next.year.trim(),
			rating,
			badge: rating == null && next.id ? "new" : null,
			kind: next.kind,
			poster: next.poster,
			posterLarge: next.posterLarge,
			posterAlt: next.posterAlt,
			imdbUrl: next.imdbUrl.trim() || null,
			plot: next.plot.trim() || null
		});
		onClose();
	}
	function onTitleKeyDown(event) {
		if (!listOpen || optionCount === 0) {
			if (event.key === "ArrowDown" && optionCount > 0) {
				setListOpen(true);
				event.preventDefault();
			}
			return;
		}
		if (event.key === "ArrowDown") {
			event.preventDefault();
			setHighlight((value) => (value + 1) % optionCount);
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			setHighlight((value) => (value - 1 + optionCount) % optionCount);
		} else if (event.key === "Enter" && optionCount > 0) {
			event.preventDefault();
			const local = localHits[highlight];
			if (local) {
				onOpenExisting(local.item.id);
				onClose();
				return;
			}
			const remote = remoteHits[highlight - localHits.length];
			if (remote) applyHit(remote);
		}
	}
	if (!open) return null;
	let optionIndex = -1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-40 flex items-end justify-center bg-bg/80 p-3 sm:items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "absolute inset-0",
			"aria-label": "Close add title",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": titleId,
			onSubmit,
			className: "relative z-10 max-h-screen w-full max-w-xl overflow-y-auto rounded-xl border border-line bg-surface p-4 shadow-neon sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-pink uppercase",
						children: "New title"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: titleId,
						className: "font-display text-2xl font-bold",
						children: "Add to the shelf"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 min-w-11 rounded-md text-muted",
						onClick: onClose,
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mx-auto size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: rootRef,
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-2 block text-sm text-muted",
							htmlFor: `${titleId}-input`,
							children: "Title"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: `${titleId}-input`,
									role: "combobox",
									"aria-expanded": listOpen,
									"aria-controls": listId,
									"aria-autocomplete": "list",
									autoFocus: true,
									value: query,
									placeholder: "Start typing a name",
									onChange: (event) => {
										const value = event.target.value;
										setQuery(value);
										setAllowManual(false);
										setDraft((current) => ({
											...current,
											name: value,
											id: null,
											filled: false,
											year: "",
											rating: "",
											imdbUrl: "",
											plot: "",
											poster: null,
											posterLarge: null,
											posterAlt: null
										}));
										setMessage("");
									},
									onFocus: () => {
										if (optionCount > 0) setListOpen(true);
									},
									onKeyDown: onTitleKeyDown,
									className: "min-h-11 w-full rounded-md border border-line bg-surface-2 pr-10 pl-10 text-fg outline-none"
								}),
								searching || lookupBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "absolute top-1/2 right-3 size-4 -translate-y-1/2 animate-spin text-pink" }) : null
							]
						}),
						listOpen && (optionCount > 0 || error) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							id: listId,
							role: "listbox",
							className: "absolute z-20 mt-2 max-h-80 w-full overflow-y-auto rounded-md border border-line bg-surface-2 p-1 shadow-neon",
							children: [
								localHits.map(({ item }) => {
									optionIndex += 1;
									const selected = optionIndex === highlight;
									const index = optionIndex;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										role: "option",
										"aria-selected": selected,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: cn("flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-2 text-left", selected && "bg-bg"),
											onMouseEnter: () => setHighlight(index),
											onClick: () => {
												onOpenExisting(item.id);
												onClose();
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Poster, {
												id: item.id,
												name: item.name,
												className: "w-10 shrink-0 rounded-sm"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block truncate font-medium",
													children: item.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block text-sm text-muted",
													children: [
														item.year ? `${item.year} · ` : "",
														shelfLabel(item.shelf),
														" · On your shelf"
													]
												})]
											})]
										})
									}, `local-${item.id}`);
								}),
								remoteHits.map((hit) => {
									optionIndex += 1;
									const selected = optionIndex === highlight;
									const index = optionIndex;
									const owned = existingIds.has(hit.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										role: "option",
										"aria-selected": selected,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: cn("flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-2 text-left", selected && "bg-bg"),
											onMouseEnter: () => setHighlight(index),
											onClick: () => void applyHit(hit),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Poster, {
												id: hit.id,
												name: hit.name,
												src: hit.poster,
												fallback: hit.poster,
												className: "w-10 shrink-0 rounded-sm"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block truncate font-medium",
													children: hit.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block truncate text-sm text-muted",
													children: [[
														hit.year,
														hit.kindLabel,
														hit.cast
													].filter(Boolean).join(" · "), owned ? " · On your shelf" : ""]
												})]
											})]
										})
									}, hit.id);
								}),
								optionCount === 0 && error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "px-3 py-3 text-sm text-muted",
									children: error
								}) : null
							]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("mt-4 grid gap-3 sm:grid-cols-3", draft.filled && "just-filled rounded-md"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Year",
							value: draft.year,
							busy: lookupBusy,
							onChange: (year) => setDraft((current) => ({
								...current,
								year
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "IMDb score",
							value: draft.rating,
							busy: lookupBusy,
							inputMode: "decimal",
							onChange: (rating) => setDraft((current) => ({
								...current,
								rating
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm text-muted",
							children: ["IMDb link", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-2 flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface-2 px-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draft.imdbUrl,
									disabled: lookupBusy,
									onChange: (event) => setDraft((current) => ({
										...current,
										imdbUrl: event.target.value
									})),
									placeholder: lookupBusy ? "Pulling…" : "https://www.imdb.com/title/…",
									className: "w-full min-w-0 bg-transparent text-sm text-fg outline-none"
								}), draft.imdbUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: draft.imdbUrl,
									target: "_blank",
									rel: "noreferrer",
									"aria-label": "Open IMDb link",
									className: "text-pink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-4" })
								}) : null]
							})]
						})
					]
				}, filledKey),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 min-h-5 text-sm text-violet",
					children: lookupBusy ? "Pulling year, score, and IMDb link…" : message
				}),
				draft.plot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: draft.plot
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "mb-2 text-sm text-muted",
						children: "Shelf"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
						children: SHELVES.map((shelf) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": draft.shelf === shelf.id,
							onClick: () => setDraft((current) => ({
								...current,
								shelf: shelf.id
							})),
							className: cn("min-h-11 rounded-md border px-2 text-sm font-medium", draft.shelf === shelf.id ? "border-pink bg-pink text-bg" : "border-line bg-surface-2 text-fg"),
							children: shelf.label
						}, shelf.id))
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-pink",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-11 rounded-md border border-line px-4 text-sm font-medium",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: lookupBusy,
						className: "min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60",
						children: lookupBusy ? "Checking IMDb…" : "Add to shelf"
					})]
				})
			]
		})]
	});
}
function Field({ label, value, busy, onChange, inputMode }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm text-muted",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			disabled: busy,
			inputMode,
			placeholder: busy ? "Pulling…" : "—",
			onChange: (event) => onChange(event.target.value),
			className: "mt-2 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
		})]
	});
}
var checkSources = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	return { urls: (Array.isArray(input?.urls) ? input.urls.filter((url) => typeof url === "string") : []).slice(0, 40) };
}).handler(createSsrRpc("a9e242182965ce0583ad57dc7a70dddf962e1dc3ddf0acbc09177fd36fdc6a2d"));
function SourcesPanel({ sources, onAdd, onUpdate, onDuplicate, onRemove, check = true }) {
	const [label, setLabel] = (0, import_react.useState)("");
	const [url, setUrl] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [checks, setChecks] = (0, import_react.useState)({});
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [draftLabel, setDraftLabel] = (0, import_react.useState)("");
	const [draftUrl, setDraftUrl] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(null);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const signature = sources.map((item) => item.url).join("\n");
	(0, import_react.useEffect)(() => {
		if (!check) return;
		let cancel = false;
		const urls = sources.map((item) => item.url);
		if (!urls.length) return;
		checkSources({ data: { urls } }).then((rows) => {
			if (cancel) return;
			const next = {};
			rows.forEach((row, index) => {
				const key = urls[index];
				if (key) next[key] = row;
			});
			setChecks(next);
		}).catch(() => {
			if (!cancel) setError("Couldn't check those links just now.");
		});
		return () => {
			cancel = true;
		};
	}, [signature, check]);
	function add(event) {
		event.preventDefault();
		const next = canonicalSourceUrl(url);
		if (!next) {
			setError("Use a public http or https address.");
			return;
		}
		onAdd(label.trim() || sourceLabel(next), next);
		setLabel("");
		setUrl("");
		setError("");
	}
	async function copy(id, value) {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(id);
			window.setTimeout(() => setCopied((current) => current === id ? null : current), 1200);
		} catch {
			setError("Couldn't copy that address.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-6",
		"aria-labelledby": "sources-heading",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "sources-heading",
					className: "font-display text-xl font-bold",
					children: "Sources"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: sources.length
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 text-sm text-muted",
				children: "A shared check, at most every six hours. Green is up, yellow is unknown or unhappy, red is down."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: add,
				className: "grid gap-2 rounded-xl border border-line bg-surface p-3 sm:grid-cols-[1fr_1.4fr_auto]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: label,
						onChange: (event) => setLabel(event.target.value),
						placeholder: "Name",
						"aria-label": "Source name",
						className: "min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: url,
						onChange: (event) => setUrl(event.target.value),
						placeholder: "https://",
						"aria-label": "Source address",
						inputMode: "url",
						className: "min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-pink px-4 text-sm font-semibold text-bg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add"]
					})
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-pink",
				children: error
			}) : null,
			sources.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-lg border border-dashed border-line px-4 py-8 text-center text-muted",
				children: "No sources yet. Add a site you actually use."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex flex-col gap-2",
				children: sources.map((item) => {
					const check = checks[item.url];
					const status = check?.status ?? "unknown";
					if (editing === item.id) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg border border-violet bg-surface p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: draftLabel,
								onChange: (event) => setDraftLabel(event.target.value),
								"aria-label": "Edit name",
								className: "min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: draftUrl,
								onChange: (event) => setDraftUrl(event.target.value),
								"aria-label": "Edit address",
								className: "min-h-11 rounded-md border border-line bg-surface-2 px-3 outline-none"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									const next = canonicalSourceUrl(draftUrl);
									if (!next) {
										setError("Use a public http or https address.");
										return;
									}
									onUpdate(item.id, draftLabel, next);
									setEditing(null);
									setError("");
								},
								className: "min-h-11 rounded-md bg-pink px-3 text-sm font-semibold text-bg",
								children: "Save"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "min-h-11 rounded-md border border-line px-3 text-sm font-semibold",
								children: "Cancel"
							})]
						})]
					}, item.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg border border-line bg-surface p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusDot, { status }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-display text-lg font-bold",
										children: item.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm text-muted",
										children: item.url
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs tracking-widest text-muted uppercase",
										children: statusText(status, check?.checkedAt ?? null)
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: item.url,
									target: "_blank",
									rel: "noreferrer noopener",
									className: "inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-4" }), "Visit"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void copy(item.id, item.url),
									className: "inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), copied === item.id ? "Copied" : "Copy"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onDuplicate(item.id),
									className: "inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Files, { className: "size-4" }), "Duplicate"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setEditing(item.id);
										setDraftLabel(item.label);
										setDraftUrl(item.url);
										setPendingDelete(null);
									},
									className: "inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "Edit"]
								}),
								pendingDelete === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onRemove(item.id);
										setPendingDelete(null);
									},
									className: "inline-flex min-h-11 items-center gap-1 rounded-md border border-pink px-3 text-sm font-semibold text-pink",
									children: "Confirm delete"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPendingDelete(item.id),
									className: "inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Delete"]
								})
							]
						})]
					}, item.id);
				})
			})
		]
	});
}
function StatusDot({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("mt-2 size-3 shrink-0 rounded-full", status === "up" && "bg-up", (status === "problem" || status === "unknown") && "bg-warn", status === "down" && "bg-down"),
		"aria-hidden": "true"
	});
}
function statusText(status, checkedAt) {
	const when = checkedAt ? ` · ${ago(checkedAt)}` : "";
	if (status === "up") return `Up${when}`;
	if (status === "down") return `Down${when}`;
	if (status === "problem") return `Problem${when}`;
	return "Unknown";
}
function ago(checkedAt) {
	const minutes = Math.max(0, Math.round((Date.now() - checkedAt) / 6e4));
	if (minutes < 1) return "just now";
	if (minutes < 60) return `${minutes}m ago`;
	const hours = Math.round(minutes / 60);
	if (hours < 36) return `${hours}h ago`;
	return `${Math.round(hours / 24)}d ago`;
}
var PLOTS = {
	"tt0088258": "Spinal Tap, one of England's loudest bands, is chronicled by film director Marty DiBergi on what proves to be a fateful tour.",
	"tt0053472": "A small-time crook, hunted by the authorities for a car theft and the murder of a police officer, attempts to persuade a hip American journalism student to run away with him to Italy.",
	"tt0151804": "Three company workers who hate their jobs decide to rebel against their greedy boss.",
	"tt33332385": "A skeptical mayor leads the superstitious residents of a cursed New England island.",
	"tt9140560": "Blends the style of classic sitcoms with the MCU, in which Wanda Maximoff and Vision - two super-powered beings living their ideal suburban lives - begin to suspect that everything is not as it seems.",
	"tt44877899": "Internet icons the Sidemen drop content creators into the great outdoors to battle through challenges, temptations and scheming for a share of £1 million.",
	"tt0317248": "In the slums of Rio, two kids' paths diverge as one struggles to become a photographer and the other a kingpin.",
	"tt0034583": "A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover and her fugitive husband escape the Nazis in French Morocco.",
	"tt0082971": "In 1936, archaeologist Indiana Jones is tasked by Army Intelligence to help locate a legendary ancient power, the Ark of Covenant, before the Nazis get it first.",
	"tt0056172": "The story of T.E. Lawrence, the English officer who successfully united and led the diverse, often warring, Arab tribes during World War I in order to fight the Turks.",
	"tt0053291": "After two male musicians witness a mob hit, they flee the state in an all-female band disguised as women, but further complications set in.",
	"tt29623480": "A sentient robot stranded on an uninhabited island raises an orphaned gosling while trying to fit in with the local wildlife.",
	"tt0083658": "A blade runner must pursue and terminate four replicants who stole a ship in space and have returned to Earth to find their creator.",
	"tt2015381": "A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.",
	"tt1856101": "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
	"tt0088846": "A bureaucrat in a dystopic society becomes an enemy of the state as he pursues the woman of his dreams.",
	"tt14230458": "An account of the fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant and unorthodox scientist Dr. Godwin Baxter.",
	"tt0134847": "A transport ship crashes and leaves its crew stranded on a desert planet inhabited by bloodthirsty creatures that come out during an eclipse.",
	"tt0117509": "Shakespeare's famous play is updated to the hip modern suburb of Verona still retaining its original dialogue.",
	"tt1645170": "The heroic story of a dictator who risked his life to ensure that democracy would never come to the country he so lovingly oppressed.",
	"tt34890576": "Rising Hollywood star Matt Hagen descends into a horrifying revenge-filled monster when scientific ambition strips him of his identity and humanity.",
	"tt14153236": "A warrior from a post-apocalyptic future travels to 1997 to protect an AI scientist being hunted by an unfeeling and indestructible cyborg.",
	"tt2056785": "The adventures of Prue McKeel as she sets off to the forests outside Portland to find her kidnapped brother.",
	"tt0113568": "A cyborg policewoman and her partner hunt a mysterious and powerful hacker called the Puppet Master.",
	"tt0119116": "When a supreme being crashes into his taxi, a former commando turned 23rd-century cabbie must help her retrieve four elemental stones to destroy an ancient evil—before a ruthless industrialist and human nature undo them all.",
	"tt1136608": "In a future Earth in which aliens are isolated in a remote ghetto, a government agent finds himself banished there.",
	"tt0343818": "In 2035, a technophobic cop investigates a crime that may have been perpetrated by a robot, which leads to a larger threat to humanity.",
	"tt0104558": "A Hong Kong detective teams up with his female Red Chinese counterpart to stop a Chinese drug czar.",
	"tt0113326": "A young man visiting and helping his uncle in New York City finds himself forced to fight a street gang and the mob with his martial art skills.",
	"tt0942385": "Through a series of freak occurrences, a group of actors shooting a big-budget war movie are forced to become the soldiers they are portraying.",
	"tt0255798": "After receiving organ transplants from various animal donors, a man finds himself taking on the traits of those animals.",
	"tt2239822": "A dark force threatens Alpha, a vast metropolis and home to species from a thousand planets. Special operatives Valerian and Laureline must race to identify the marauding menace and safeguard not just Alpha, but the future of the ...",
	"tt0296572": "The wanted criminal Richard Bruno Riddick arrives on a planet called Helion Prime and finds himself up against an invading empire called the Necromongers, an army that plans to convert or kill all humans in the universe.",
	"tt12590266": "A Street Kid trying to survive in a technology and body modification-obsessed city of the future. Having everything to lose, he chooses to stay alive by becoming an Edgerunner, a Mercenary outlaw also known as a Cyberpunk.",
	"tt1324968": "Michiko is a free-willed \"sexy diva\" who escaped from prison, while Hatchin is a run away girl fleeing from her strict catholic foster family. The two join forces and set off on an unpredictable road trip seeking their own freedom.",
	"tt21929358": "Akihabara is the center of the universe for the coolest hobbies and quirkiest pleasures. In spring 1999, the bright Nagomi Wahira moves there and dreams of working in a maid café.",
	"tt37692332": "Follows President Andre Curtis and his eccentric staff as they deal with various crises that Rick Sanchez typically ignores.",
	"tt13309742": "In Edo-period Japan, a young warrior driven by a dream of revenge cuts a bloody path toward destiny.",
	"tt14688458": "Men and women live in a giant silo underground with several regulations which they believe are in place to protect them from the toxic and ruined world on the surface.",
	"tt0804484": "A complex saga of humans scattered on planets throughout the galaxy all living under the rule of the Galactic Empire.",
	"tt8101850": "After she very narrowly survives a serious car accident, a woman discovers that she has a new relationship with time.",
	"tt14205554": "A world-renowned K-Pop girl group balance their lives in the spotlight with their secret identities as demon hunters.",
	"tt11280740": "Mark works at Lumon, where a surgical procedure divides work memories from the rest of his life, until the two sides start to leak.",
	"tt3230854": "In a future where humanity has colonized the Solar System, a detective and a ship's crew are pulled into a conspiracy that could start a war.",
	"tt2085059": "Standalone stories look at a high-tech future where each invention is a dark reflection of the people who use it.",
	"tt4158110": "A cybersecurity engineer who also hacks by night joins a group that wants to erase the debt that binds the world.",
	"tt5753856": "Missing children in a German town pull four families into a knot of time travel that spans several generations.",
	"tt8134186": "A software engineer at a quantum computing company suspects the project she was shut out of can predict — and shape — the future.",
	"tt0133093": "A hacker learns that everyday reality is a simulation and joins a rebellion against the machines that run it.",
	"tt0470752": "A programmer is invited to administer a test that will decide whether a humanoid robot is truly conscious.",
	"tt2543164": "A linguist is recruited to communicate with aliens whose arrival forces humanity to rethink time itself.",
	"tt1798709": "A lonely writer falls in love with the artificial intelligence that organizes his life.",
	"tt0206634": "In a future where humanity can no longer have children, a disillusioned man is asked to protect the one woman who is pregnant.",
	"tt1910272": "A self-styled mad scientist and his friends accidentally open a path to a future that refuses to stay hypothetical.",
	"tt2379308": "In a Japan measured by a system that judges the criminal mind, inspectors hunt people the system has marked for enforcement.",
	"tt0094625": "A biker in neo-Tokyo is pulled into a military secret after his friend gains terrifying powers from a government experiment.",
	"tt11126994": "Orphaned sisters on opposite sides of a gleaming city and its undercity are caught in a war over a hextech invention.",
	"tt9561862": "A collection of animated short stories, mostly science fiction, each with its own world and a sting in the ending.",
	"tt6741278": "A teenager discovers his father is the world's most powerful superhero, and that the family business is more violent than it looks.",
	"tt21096220": "The survivors of a deep-space freighter crash try to stay alive on a planet whose ecosystem is as beautiful as it is lethal.",
	"tt26545992": "Lanterns follows new recruit John Stewart and Lantern legend Hal Jordan, two intergalactic cops drawn into a dark, Earth-based mystery as they investigate a murder in the American heartland.",
	"tt15765670": "A quiet loner and the popular girl at school find common ground, making their cosplay dreams come true.",
	"tt30217403": "When Momo and Okarun's beliefs clash, they're thrown into a world of ghosts, aliens and awakened powers.",
	"tt7865090": "In a future world where humanity has been driven to endangerment by giant beasts, a strike force is assembled to destroy the monsters and save the world.",
	"tt9193770": "The worlds of isekai sagas collide and cross over, resulting in comical chaos.",
	"tt13851958": "The female looking and first autonomous AI named Diva is created for one mission to make everyone happy by singing. Shortly Diva is confronted by an unknown \"program\" from the future with objective to make Diva join him and destro...",
	"tt0213338": "Intergalactic loners team up to track down fugitives and turn them in for cold hard cash.",
	"tt4574334": "In 1980s Indiana, a group of young friends witness supernatural forces and secret government exploits. As they search for answers, the children unravel a series of extraordinary mysteries.",
	"tt11041332": "A wildly talented girls' high school soccer team become the unlucky survivors of a plane crash deep in the Canadian wilderness.",
	"tt8910922": "A family of aliens move to middle America, where they debate whether life is better there or on their home planet.",
	"tt22248376": "Elf mage Frieren and her fellow adventurers have defeated the Demon King and brought peace to the land. But Frieren will long outlive the rest of her former party. How will she come to understand what life means to the people arou...",
	"tt0962826": "A Japanese businessman, captured by modern-day pirates, is written off and left for dead by his company. Tired of the corporate life, he opts to stick with the mercenaries that kidnapped him, becoming part of their gang.",
	"tt6317068": "An astronaut named Gary and his planet-destroying sidekick called Mooncake embark on serialized journeys through space in order to unlock the mystery of where the universe actually ends and if it actually does exist.",
	"tt2149175": "At the height of the Cold War, married KGB spies pose as Americans in Washington, D.C.",
	"tt3114390": "A young girl arrives at a school of superhumans to find out the truth behind her father's murder.",
	"tt2230051": "Issei Hyoudou, a high-school student, is killed on his first date and reincarnated as a devil serving Rias Gremory.",
	"tt10231312": "For employees of the Deep State, conspiracies aren't just theories — they're fact. And keeping them a secret is a full-time job.",
	"tt5363918": "Set in a ruined medieval city called Dreamland, Disenchantment follows the grubby adventures of a hard-drinking princess, her feisty elf companion and her personal demon.",
	"tt2861424": "The fractured domestic lives of a nihilistic mad scientist and his anxious grandson are further complicated by their inter-dimensional misadventures.",
	"tt2560140": "In a world where humanity shelters behind towering walls from man-eating Titans, a determined teen joins the elite Survey Corps to fight the giants and uncover the secrets of their origin.",
	"tt0264235": "Larry David stars as an over-the-top version of himself in this comedy series that shows how seemingly trivial details of day-to-day life can precipitate a catastrophic chain of events.",
	"tt0149460": "The adventures of a late-20th-century New York City pizza delivery boy, Philip J. Fry, who, after being unwittingly cryogenically frozen for one thousand years, finds employment at Planet Express, an interplanetary delivery company in the retro-futuristic 31st century.",
	"tt2342499": "A young and single crew lives, loves and works aboard a luxurious yacht, meeting the ever-changing needs of demanding clients while visiting some of the world's most beautiful destinations.",
	"tt0412142": "Using a crack team of doctors and his wits, an antisocial maverick doctor specializing in diagnostic medicine does whatever it takes to solve puzzling cases that come his way.",
	"tt0118375": "A straight-laced propane salesman in Arlen, Texas tries to deal with the wacky antics of his family and friends, while also trying to keep his son in line.",
	"tt3868860": "A reality show that follows singles yearning for a life-long partnership as they agree to a provocative proposal: getting legally married to a stranger the moment they first meet.",
	"tt0397306": "The escapades of Stan Smith, a conservative C.I.A. Agent dealing with family life, while keeping America safe.",
	"tt0121955": "The misadventures of four foul-mouthed, dirty-minded, irreverent grade-schoolers who live in the quiet, dysfunctional mountain town of South Park, Colorado.",
	"tt0418372": "Couples compete to renovate rundown buildings into high-end apartments and sell them at auction for the highest price to receive a prize of $100,000.",
	"tt0096697": "The satiric half-hour adventures of a working-class family in the misfit city of Springfield.",
	"tt3469050": "Using a unique 90 Day Fiance visa, overseas fiances travel to the US to live with their partners for the first time, and have 90 days to decide to get married or send them home.",
	"tt9412652": "",
	"tt32295571": ""
};
function plotFor(id, custom) {
	const own = custom?.trim();
	if (own) return own;
	return PLOTS[id] ?? "";
}
var findTrailer = createServerFn({ method: "POST" }).validator((input) => {
	const name = String(input?.name ?? "").trim().slice(0, 120);
	const year = String(input?.year ?? "").trim().slice(0, 24);
	if (name.length < 1) throw new Error("Name a title.");
	return {
		name,
		year
	};
}).handler(createSsrRpc("a854ae8348c5d9e52ce0cefcf8c188c9966a4dc12487396ed06f93d32a226815"));
var getNotice = createServerFn({ method: "GET" }).handler(createSsrRpc("c34ef57fe0816f00014163a5c2d5d1fb4d515429db053de2f5d281ea2feab91b"));
var saveNotice = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const body = String(input?.body ?? "").trim();
	if (body.length < 1 || body.length > 800) throw new Error("Keep the welcome between 1 and 800 characters.");
	return {
		visible: input?.visible !== false,
		body
	};
}).handler(createSsrRpc("ac5245c9c8466557c258bafd0fbe3bf22434e65c2588433fde5ea6ccc80bc6a2"));
var DISMISS_KEY = "house-lights-welcome";
function WelcomeNote({ admin }) {
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [dismissed, setDismissed] = (0, import_react.useState)(null);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		try {
			setDismissed(localStorage.getItem(DISMISS_KEY));
		} catch {
			setDismissed(null);
		}
		getNotice().then((next) => {
			setNotice(next);
			setDraft(next.body);
		}).catch(() => setNotice(null));
	}, []);
	if (!notice) return null;
	const showing = notice.visible && dismissed !== notice.body;
	function dismiss() {
		try {
			localStorage.setItem(DISMISS_KEY, notice?.body ?? "");
		} catch {}
		setDismissed(notice?.body ?? "");
	}
	function restore() {
		try {
			localStorage.removeItem(DISMISS_KEY);
		} catch {}
		setDismissed(null);
	}
	async function save(visible, body) {
		setBusy(true);
		setError("");
		try {
			const saved = await saveNotice({ data: {
				visible,
				body
			} });
			setNotice(saved);
			setDraft(saved.body);
			setEditing(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Couldn't save the welcome.");
		} finally {
			setBusy(false);
		}
	}
	if (!showing && !admin) return null;
	const personallyClosed = notice.visible && !showing;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-3 rounded-xl border border-line bg-surface px-4 py-3",
		children: [showing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 flex-1 whitespace-pre-wrap text-sm text-fg",
				children: notice.body
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: dismiss,
				"aria-label": "Close welcome",
				className: "grid size-9 shrink-0 place-items-center text-muted",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
			})]
		}) : personallyClosed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "You closed this welcome. It still shows for everyone else."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "The welcome message is hidden for everyone."
		}), admin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex flex-col gap-2",
			children: [editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: draft,
				onChange: (event) => setDraft(event.target.value),
				maxLength: 800,
				rows: 5,
				"aria-label": "Welcome message",
				className: "w-full resize-none rounded-md border border-line bg-surface-2 px-3 py-2 text-sm text-fg outline-none"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					onClick: () => void save(notice.visible, draft),
					className: "min-h-11 rounded-md bg-pink px-3 text-sm font-semibold text-bg disabled:opacity-60",
					children: "Save copy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setDraft(notice.body);
						setEditing(false);
					},
					className: "min-h-11 px-3 text-sm text-muted",
					children: "Cancel"
				})]
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setEditing(true),
						className: "min-h-11 text-sm font-semibold text-violet",
						children: "Edit welcome"
					}),
					personallyClosed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: restore,
						className: "min-h-11 text-sm font-semibold text-pink",
						children: "Show it here again"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: () => void save(!notice.visible, notice.body),
						className: "min-h-11 text-sm font-semibold text-muted disabled:opacity-60",
						children: notice.visible ? "Hide for everyone" : "Show for everyone"
					})
				]
			}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-pink",
				children: error
			}) : null]
		}) : null]
	});
}
function scoreText(title) {
	if (title.rating != null) return title.rating.toFixed(1);
	if (title.badge === "soon") return "Soon";
	if (title.badge === "limited") return "Ltd";
	if (title.badge === "new") return "New";
	return "—";
}
function isCustom(title) {
	return Boolean(title.custom);
}
function blurb(title) {
	return plotFor(title.id, isCustom(title) ? title.plot : null);
}
function posterChain(title) {
	const extras = isCustom(title) ? [
		title.posterLarge,
		title.poster,
		title.posterAlt
	] : [];
	return largestPosters(title.id, extras);
}
function artOf(title, size) {
	if (isCustom(title)) return {
		src: size === "medium" ? title.posterLarge || title.poster : title.poster,
		fallback: title.posterAlt
	};
	return {
		src: null,
		fallback: null
	};
}
function linkOf(title) {
	if (isCustom(title)) return title.imdbUrl;
	return imdbUrl(title.id);
}
function HouseApp({ demo = false }) {
	const { user, isPending } = useCurrentUserState();
	if (demo) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HouseMain, { demo: true });
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HouseWait, { label: "Checking the door…" });
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HouseMain, {});
}
function AccountChip({ demo = false }) {
	const { user } = useCurrentUserState();
	const [account, setAccount] = (0, import_react.useState)(null);
	const [photoOpen, setPhotoOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (demo) return;
		getAccount().then(setAccount).catch(() => setAccount(null));
	}, [demo]);
	if (demo) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/login",
		className: "inline-flex h-9 items-center rounded-md border border-line px-3 text-sm font-semibold text-pink",
		children: "Sign in"
	});
	const name = account?.name || user?.displayName || "Account";
	const initial = name.trim().charAt(0).toUpperCase() || "H";
	const image = account?.image ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-9 items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-9 items-center rounded-md border border-line bg-surface pr-3 pl-1.5",
			children: [image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setPhotoOpen(true),
				"aria-label": `View photo of ${name}`,
				className: "grid size-7 place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: image,
					alt: "",
					className: "size-6 rounded-full object-cover"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-6 place-items-center rounded-full bg-surface-2 font-display text-xs font-bold text-pink",
				children: initial
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/account",
				"aria-label": "Your profile",
				className: "max-w-36 truncate pl-1.5 text-sm font-semibold",
				children: name
			})]
		}), photoOpen && image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageZoom, {
			src: image,
			alt: `${name} photo`,
			onClose: () => setPhotoOpen(false)
		}) : null]
	});
}
function HouseWait({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-screen max-w-6xl place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: label
		})
	});
}
function HouseMain({ demo = false }) {
	const house = useHouse({ demo });
	const [shelf, setShelf] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [addShelf, setAddShelf] = (0, import_react.useState)("all");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const [eraseId, setEraseId] = (0, import_react.useState)(null);
	const [zoomId, setZoomId] = (0, import_react.useState)(null);
	const [spunId, setSpunId] = (0, import_react.useState)(null);
	const [watchingOpen, setWatchingOpen] = (0, import_react.useState)(false);
	const [admin, setAdmin] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (demo) return;
		getAccount().then((account) => setAdmin(account.role === "admin")).catch(() => setAdmin(false));
	}, [demo]);
	const visible = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return house.titles.filter((title) => {
			if (shelf !== "all" && title.shelf !== shelf) return false;
			if (house.hideSeen && house.statusOf(title.id) === "seen") return false;
			if (q && !title.name.toLowerCase().includes(q)) return false;
			return true;
		}).sort(compareTitles);
	}, [
		house,
		shelf,
		query
	]);
	const groups = (0, import_react.useMemo)(() => {
		const q = query.trim();
		const built = SHELVES.map((item) => ({
			id: item.id,
			label: item.label,
			items: visible.filter((title) => title.shelf === item.id)
		}));
		if (shelf !== "all" || q) {
			const label = shelf === "all" ? "Matches" : shelfLabel(shelf);
			return [{
				id: shelf,
				label,
				items: visible
			}];
		}
		if (house.library === "own") return built;
		return built.filter((group) => group.items.length > 0);
	}, [
		visible,
		shelf,
		query,
		house.library
	]);
	const queue = house.titles.filter((title) => house.statusOf(title.id) === "queue");
	const rankedQueue = [...queue].sort(compareTitles);
	const pinned = house.titles.find((title) => title.id === house.pinnedId) ?? null;
	const spun = house.titles.find((title) => title.id === spunId) ?? null;
	const pinnedLive = pinned && house.statusOf(pinned.id) !== "seen" ? pinned : null;
	const spunLive = spun && house.statusOf(spun.id) !== "seen" ? spun : null;
	const tonight = pinnedLive ?? spunLive ?? rankedQueue[0] ?? null;
	const tonightMode = pinnedLive ? "Pinned" : spunLive ? "Spun" : "Tonight";
	const tonightStatus = tonight ? house.statusOf(tonight.id) : "queue";
	const watchingTitles = house.titles.filter((title) => house.statusOf(title.id) === "watching").sort(compareTitles);
	(0, import_react.useEffect)(() => {
		if (watchingTitles.length === 0) setWatchingOpen(false);
	}, [watchingTitles.length]);
	const openTitle = house.titles.find((title) => title.id === openId) ?? null;
	const eraseTitle = house.titles.find((title) => title.id === eraseId) ?? null;
	const zoomTitle = house.titles.find((title) => title.id === zoomId) ?? null;
	(0, import_react.useEffect)(() => {
		if (!openId && !eraseId && !zoomId) return;
		const onKey = (event) => {
			if (event.key !== "Escape") return;
			if (zoomId) setZoomId(null);
			else if (eraseId) setEraseId(null);
			else setOpenId(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		openId,
		eraseId,
		zoomId
	]);
	function openAdd(next) {
		setAddShelf(next);
		setAddOpen(true);
	}
	function spin() {
		const pool = queue.length ? queue : house.titles.filter((title) => house.statusOf(title.id) !== "seen");
		const options = pool.filter((title) => title.id !== tonight?.id);
		const pickFrom = options.length ? options : pool;
		if (!pickFrom.length) return;
		const pick = pickFrom[Math.floor(Math.random() * pickFrom.length)];
		if (!pick) return;
		house.setPinned(null);
		setSpunId(pick.id);
	}
	if (!house.ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HouseWait, { label: "Opening the shelves…" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto w-full max-w-6xl px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-line pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-pink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clapperboard, {
						className: "size-5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest uppercase",
						children: "Private cinema"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-4xl font-extrabold tracking-tight sm:text-5xl",
					children: "House Lights"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountChip, { demo }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Count, {
							label: "Queue",
							value: house.counts.queue
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WatchingMenu, {
							count: watchingTitles.length,
							open: watchingOpen && watchingTitles.length > 0,
							onToggle: () => setWatchingOpen((open) => !open)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Count, {
							label: "Seen",
							value: house.counts.seen
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openAdd(shelf),
							className: "inline-flex h-9 items-center gap-1.5 rounded-md bg-pink px-3 text-sm font-semibold text-bg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add a title"]
						})
					]
				})]
			}),
			demo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 rounded-md border border-line bg-surface px-3 py-2 text-sm text-muted",
				children: "Demo shelf. Nothing you change is kept after you leave."
			}) : null,
			watchingOpen && watchingTitles.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 rounded-lg border border-violet/50 bg-surface px-3 py-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: watchingTitles.map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border-b border-line last:border-b-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpenId(title.id),
						className: "flex min-h-11 w-full items-center text-left text-sm font-semibold hover:text-pink",
						children: title.name
					})
				}, title.id)) })
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-5 rounded-xl border border-line bg-surface p-4 sm:p-5",
				"aria-labelledby": "tonight-heading",
				children: tonight ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-center gap-4 sm:grid-cols-[auto_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Poster, {
						id: tonight.id,
						name: tonight.name,
						...artOf(tonight, "medium"),
						onExpand: posterChain(tonight).length ? () => setZoomId(tonight.id) : void 0,
						className: "w-32 rounded-md shadow-neon sm:w-40"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								id: "tonight-heading",
								className: "text-xs font-semibold tracking-widest text-violet uppercase",
								children: tonightMode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 truncate font-display text-3xl font-bold sm:text-4xl",
								children: tonight.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-muted",
								children: [
									shelfLabel(tonight.shelf),
									tonight.year ? ` · ${tonight.year}` : "",
									" · ",
									scoreText(tonight)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: tonightMode === "Pinned" ? "Locked as tonight's pick." : tonightMode === "Spun" ? "Pulled from the rest of the queue." : "Highest title still in the queue."
							}),
							blurb(tonight) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 line-clamp-3 text-sm text-fg",
								children: blurb(tonight)
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: spin,
										className: "inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface-2 px-4 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "size-4 text-pink" }), "Spin"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => house.cycleStatus(tonight.id),
										"aria-label": `Mark ${tonight.name} as ${statusLabel(nextStatus(tonightStatus))}. Currently ${statusLabel(tonightStatus)}.`,
										className: cn("inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold", tonightStatus === "watching" ? "border-violet text-violet" : "border-line text-fg"),
										children: statusLabel(tonightStatus)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSpunId(null);
											house.pin(tonight.id);
										},
										className: "inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "size-4" }), house.pinnedId === tonight.id ? "Unpin" : "Pin"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setOpenId(tonight.id),
										className: "inline-flex min-h-11 items-center rounded-md px-4 text-sm font-semibold text-pink",
										children: "Details"
									})
								]
							})
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "tonight-heading",
						className: "text-xs font-semibold tracking-widest text-violet uppercase",
						children: "Tonight"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-3xl font-bold",
						children: "The queue is clear"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-muted",
						children: "Everything is marked seen, or the shelf is empty. Add something new."
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeNote, { admin: !demo && admin }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-col gap-3",
				children: [house.view === "sources" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Search the shelves"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "Search your shelves",
							"aria-label": "Search your shelves",
							className: cn("min-h-11 w-full rounded-md border border-line bg-surface pl-10 outline-none", query ? "pr-12" : "pr-3")
						}),
						query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Clear search",
							onClick: () => setQuery(""),
							className: "absolute top-1/2 right-1 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center text-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
					children: [house.view === "sources" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Sites you keep next to the shelves."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 overflow-x-auto",
						role: "tablist",
						"aria-label": "Shelves",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShelfTab, {
							active: shelf === "all",
							onClick: () => setShelf("all"),
							children: "All"
						}), SHELVES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShelfTab, {
							active: shelf === item.id,
							onClick: () => setShelf(item.id),
							children: item.label
						}, item.id))]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": house.view === "program",
								onClick: () => house.setView("program"),
								className: cn("inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium", house.view === "program" ? "border-pink text-pink" : "border-line text-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutList, { className: "size-4" }), "Program"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": house.view === "posters",
								onClick: () => house.setView("posters"),
								className: cn("inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium", house.view === "posters" ? "border-pink text-pink" : "border-line text-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "size-4" }), "Posters"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": house.view === "sources",
								onClick: () => house.setView("sources"),
								className: cn("inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium", house.view === "sources" ? "border-pink text-pink" : "border-line text-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "size-4" }), "Sources"]
							}),
							house.view === "sources" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": house.hideSeen,
								onClick: () => house.setHideSeen(!house.hideSeen),
								className: cn("inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium", house.hideSeen ? "border-violet text-violet" : "border-line text-muted"),
								children: [house.hideSeen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }), "Hide seen"]
							})
						]
					})]
				})]
			}),
			house.view === "sources" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SourcesPanel, {
				sources: house.sources,
				check: !demo,
				onAdd: house.addSource,
				onUpdate: house.updateSource,
				onDuplicate: house.duplicateSource,
				onRemove: house.removeSource
			}) : groups.length === 0 || house.library !== "own" && groups.every((group) => group.items.length === 0) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 rounded-lg border border-line bg-surface px-4 py-8 text-center text-muted",
				children: "Nothing on this shelf matches. Try another filter, or add a title."
			}) : groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				"aria-labelledby": `shelf-${group.id}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: `shelf-${group.id}`,
						className: "font-display text-xl font-bold",
						children: group.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: group.items.length
					})]
				}), group.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-dashed border-line px-4 py-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"Nothing in ",
							group.label,
							" yet. Add a title and it lands here."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionAdd, {
						label: group.label,
						onClick: () => openAdd(group.id === "all" ? shelf : group.id)
					})]
				}) : house.view === "program" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: group.items.map((title, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramRow, {
						title,
						index,
						status: house.statusOf(title.id),
						onOpen: () => setOpenId(title.id),
						onCycle: () => house.cycleStatus(title.id),
						onErase: () => setEraseId(title.id),
						onExpand: posterChain(title).length ? () => setZoomId(title.id) : void 0
					}, title.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionAdd, {
					label: group.label,
					onClick: () => openAdd(group.id === "all" ? shelf : group.id)
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5",
					children: group.items.map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PosterCard, {
						title,
						status: house.statusOf(title.id),
						onOpen: () => setOpenId(title.id),
						onCycle: () => house.cycleStatus(title.id),
						onErase: () => setEraseId(title.id)
					}, title.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionAdd, {
					label: group.label,
					onClick: () => openAdd(group.id === "all" ? shelf : group.id)
				})] })]
			}, group.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddTitle, {
				open: addOpen,
				preferredShelf: addShelf,
				existing: house.titles.map((title) => ({
					id: title.id,
					name: title.name,
					year: title.year,
					shelf: title.shelf
				})),
				onClose: () => setAddOpen(false),
				onAdd: (title) => {
					house.addCustom(title);
					setOpenId(title.id);
				},
				onOpenExisting: (id) => {
					setAddOpen(false);
					setOpenId(id);
				}
			}),
			openTitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				title: openTitle,
				status: house.statusOf(openTitle.id),
				note: house.notes[openTitle.id] ?? "",
				pinned: house.pinnedId === openTitle.id,
				onClose: () => setOpenId(null),
				onStatus: (status) => house.setStatus(openTitle.id, status),
				onNote: (note) => house.setNote(openTitle.id, note),
				stars: house.starsOf(openTitle.id),
				onRate: (value) => house.setStars(openTitle.id, value),
				onPin: () => {
					setSpunId(null);
					house.pin(openTitle.id);
				},
				onErase: () => setEraseId(openTitle.id),
				onExpand: posterChain(openTitle).length ? () => setZoomId(openTitle.id) : void 0
			}) : null,
			zoomTitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PosterZoom, {
				title: zoomTitle,
				onClose: () => setZoomId(null)
			}) : null,
			eraseTitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 flex items-end justify-center bg-bg/80 p-3 sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "absolute inset-0",
					"aria-label": "Keep title",
					onClick: () => setEraseId(null)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alertdialog",
					"aria-modal": "true",
					"aria-labelledby": "erase-title",
					"aria-describedby": "erase-copy",
					className: "relative z-10 w-full max-w-md rounded-xl border border-line bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-widest text-pink uppercase",
							children: "Erase"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "erase-title",
							className: "mt-1 font-display text-2xl font-bold",
							children: [
								"Remove ",
								eraseTitle.name,
								"?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "erase-copy",
							className: "mt-2 text-sm text-muted",
							children: "It leaves your shelves on this device. You can add it again later."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEraseId(null),
								className: "min-h-11 rounded-md border border-line px-4 text-sm font-semibold",
								children: "Keep it"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									house.erase(eraseTitle.id);
									setEraseId(null);
									if (openId === eraseTitle.id) setOpenId(null);
								},
								className: "min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg",
								children: "Erase title"
							})]
						})
					]
				})]
			}) : null
		]
	});
}
function WatchingMenu({ count, open, onToggle }) {
	const className = cn("inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm transition-colors", open ? "border-violet bg-violet/15 text-violet" : "border-line bg-surface hover:border-violet");
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("text-xs tracking-widest uppercase", open ? "text-violet" : "text-muted group-hover:text-violet"),
		children: "Watching"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "font-display text-base font-bold text-violet tabular-nums leading-none",
		children: count
	})] });
	if (count < 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className,
		children: inner
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-expanded": open,
		onClick: onToggle,
		className: cn(className, "group"),
		children: inner
	});
}
function Count({ label, value, hot }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs tracking-widest text-muted uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("font-display text-base font-bold tabular-nums leading-none", hot ? "text-violet" : "text-fg"),
			children: value
		})]
	});
}
function ShelfTab({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "tab",
		"aria-selected": active,
		onClick,
		className: cn("min-h-11 shrink-0 rounded-md border px-3 text-sm font-semibold", active ? "border-pink bg-pink text-bg" : "border-line bg-surface text-fg"),
		children
	});
}
function Score({ title }) {
	const numeric = title.rating != null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("font-display text-lg font-bold tabular-nums", numeric ? "text-pink" : "text-violet"),
		children: scoreText(title)
	});
}
function ProgramRow({ title, index, status, onOpen, onCycle, onErase, onExpand }) {
	const art = artOf(title, "small");
	const plot = blurb(title);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("flex items-center gap-3 rounded-lg border bg-surface p-2 sm:p-3", status === "watching" ? "border-violet" : "border-line", status === "seen" && "opacity-60"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden w-8 shrink-0 text-center font-display text-sm text-muted tabular-nums sm:block",
				children: String(index + 1).padStart(2, "0")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Poster, {
				id: title.id,
				name: title.name,
				src: art.src,
				fallback: art.fallback,
				onExpand,
				className: "w-12 shrink-0 rounded-sm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onOpen,
				className: "min-w-0 flex-1 py-2 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate font-display text-lg font-bold",
						children: title.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block truncate text-sm text-muted",
						children: [shelfLabel(title.shelf), title.year ? ` · ${title.year}` : ""]
					}),
					plot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 line-clamp-2 text-sm text-muted",
						children: plot
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Score, { title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCycle,
						className: "inline-flex h-9 items-center rounded-md border border-line px-2.5 text-xs font-semibold tracking-wide uppercase",
						"aria-label": `Mark ${title.name} as ${statusLabel(nextStatus(status))}. Currently ${statusLabel(status)}.`,
						children: statusLabel(status)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onErase,
						"aria-label": `Erase ${title.name}`,
						className: "inline-flex size-9 items-center justify-center rounded-md border border-line text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					})
				]
			})
		]
	});
}
function PosterCard({ title, status, onOpen, onCycle, onErase }) {
	const art = artOf(title, "medium");
	const plot = blurb(title);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("rounded-lg border bg-surface p-2", status === "watching" ? "border-violet" : "border-line", status === "seen" && "opacity-60"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Poster, {
					id: title.id,
					name: title.name,
					src: art.src,
					fallback: art.fallback,
					onPress: onOpen,
					className: "w-full rounded-md"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "pointer-events-none absolute top-2 right-2 rounded-sm bg-surface px-2 py-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Score, { title })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onOpen,
				className: "mt-2 w-full text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate font-display font-bold",
						children: title.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-sm text-muted",
						children: title.year || shelfLabel(title.shelf)
					}),
					plot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 line-clamp-2 text-sm text-muted",
						children: plot
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onCycle,
					className: "min-h-11 flex-1 rounded-md border border-line text-xs font-semibold tracking-wide uppercase",
					"aria-label": `Mark ${title.name} as ${statusLabel(nextStatus(status))}. Currently ${statusLabel(status)}.`,
					children: statusLabel(status)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onErase,
					"aria-label": `Erase ${title.name}`,
					className: "flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
				})]
			})
		]
	});
}
function Detail({ title, status, note, stars, pinned, onClose, onStatus, onNote, onRate, onPin, onErase, onExpand }) {
	const art = artOf(title, "medium");
	const href = linkOf(title);
	const plot = blurb(title);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-bg/80 p-3 sm:items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "absolute inset-0",
			"aria-label": "Close details",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "detail-title",
			className: "relative z-10 max-h-screen w-full max-w-lg overflow-y-auto rounded-xl border border-line bg-surface p-4 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "absolute top-3 right-3 min-h-11 min-w-11 rounded-md text-muted",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mx-auto size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[5.5rem_1fr] gap-4 sm:grid-cols-[9rem_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Poster, {
						id: title.id,
						name: title.name,
						src: art.src,
						fallback: art.fallback,
						onExpand,
						expandHint: true,
						className: "w-full rounded-md"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold tracking-widest text-pink uppercase",
								children: shelfLabel(title.shelf)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "detail-title",
								className: "font-display text-2xl font-bold",
								children: title.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-muted",
								children: [
									title.year || "Year unknown",
									" · ",
									scoreText(title)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarRating, {
								value: stars,
								onChange: onRate
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-violet uppercase",
						children: "Plot"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: plot || "No plot on file for this title."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trailer, {
					name: title.name,
					year: title.year
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-3 gap-2",
					role: "group",
					"aria-label": "Status",
					children: [
						"queue",
						"watching",
						"seen"
					].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": status === value,
						onClick: () => onStatus(value),
						className: cn("min-h-11 rounded-md border text-sm font-semibold", status === value ? "border-pink bg-pink text-bg" : "border-line text-fg"),
						children: statusLabel(value)
					}, value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm text-muted",
					children: ["Notes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: note,
						onChange: (event) => onNote(event.target.value),
						rows: 3,
						maxLength: 500,
						className: "mt-2 w-full resize-none rounded-md border border-line bg-surface-2 px-3 py-2 text-fg outline-none"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onPin,
							className: cn("inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold", pinned ? "border-violet text-violet" : "border-line"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "size-4" }), pinned ? "Unpin" : "Pin tonight"]
						}),
						href ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold text-pink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-4" }), "IMDb"]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onErase,
							className: "inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Erase"]
						})
					]
				})
			]
		})]
	});
}
function SectionAdd({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-label": `Add a title to ${label}`,
		className: "mt-3 inline-flex min-h-11 items-center gap-2 rounded-md border border-dashed border-line px-4 text-sm font-semibold text-pink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add a title"]
	});
}
function StarRating({ value, onChange }) {
	const [hover, setHover] = (0, import_react.useState)(0);
	const shown = hover || value;
	function pick(next) {
		onChange(Math.abs(next - value) < .01 ? 0 : next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-wide text-muted",
			children: "My rating"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-0.5 flex w-fit items-center gap-1.5",
			onMouseLeave: () => setHover(0),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex",
				role: "group",
				"aria-label": "My rating",
				children: [
					1,
					2,
					3,
					4,
					5
				].map((star) => {
					const fill = Math.min(1, Math.max(0, shown - (star - 1)));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative grid size-8 place-items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative size-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-5 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-y-0 left-0 overflow-hidden",
									style: { width: `${fill * 100}%` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-5 fill-pink text-pink" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `${star - .5} stars`,
								onMouseEnter: () => setHover(star - .5),
								onFocus: () => setHover(star - .5),
								onClick: () => pick(star - .5),
								className: "absolute inset-y-0 left-0 w-1/2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `${star} stars`,
								onMouseEnter: () => setHover(star),
								onFocus: () => setHover(star),
								onClick: () => pick(star),
								className: "absolute inset-y-0 right-0 w-1/2"
							})
						]
					}, star);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-7 text-sm font-semibold text-pink tabular-nums",
				children: shown ? shown.toFixed(1) : ""
			})]
		})]
	});
}
function Trailer({ name, year }) {
	const [videoId, setVideoId] = (0, import_react.useState)(void 0);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		setVideoId(void 0);
		findTrailer({ data: {
			name,
			year
		} }).then((result) => {
			if (!cancel) setVideoId(result.videoId);
		}).catch(() => {
			if (!cancel) setVideoId(null);
		});
		return () => {
			cancel = true;
		};
	}, [name, year]);
	const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} official trailer`)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-widest text-violet uppercase",
			children: "Trailer"
		}), videoId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 aspect-video overflow-hidden rounded-md bg-bg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: `${name} trailer`,
				src: `https://www.youtube-nocookie.com/embed/${videoId}`,
				className: "h-full w-full",
				allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
				allowFullScreen: true
			})
		}) : videoId === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: search,
			target: "_blank",
			rel: "noreferrer",
			className: "mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-pink",
			children: "Watch the trailer"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "Finding the trailer…"
		})]
	});
}
function PosterZoom({ title, onClose }) {
	const sources = posterChain(title);
	const [index, setIndex] = (0, import_react.useState)(0);
	const src = sources[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-bg p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "absolute inset-0",
				"aria-label": "Close poster",
				onClick: onClose
			}),
			src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: `${title.name} poster`,
				referrerPolicy: "no-referrer",
				className: "relative z-10 max-h-full max-w-full cursor-pointer object-contain",
				onClick: onClose,
				onError: () => setIndex((value) => value + 1)
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "relative z-10 text-muted",
				children: "That poster didn't load."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onClose,
				"aria-label": "Close poster",
				className: "absolute top-3 right-3 z-20 flex min-h-11 min-w-11 items-center justify-center rounded-md bg-surface text-fg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
			})
		]
	});
}
export { HouseApp as t };
