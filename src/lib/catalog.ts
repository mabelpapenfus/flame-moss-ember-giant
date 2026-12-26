export type Shelf = "shows" | "movies" | "anime" | "cartoons";
export type Kind = "movie" | "series";
export type Badge = "new" | "soon" | "limited";

export type SeedTitle = {
  id: string;
  name: string;
  shelf: Shelf;
  year: string;
  rating: number | null;
  badge: Badge | null;
  kind: Kind;
};

export const SHELVES: { id: Shelf; label: string }[] = [
  { id: "shows", label: "Shows" },
  { id: "movies", label: "Movies" },
  { id: "anime", label: "Anime" },
  { id: "cartoons", label: "Cartoons" },
];

export const SEED: SeedTitle[] = [
  { id: "tt0264235", name: "Curb Your Enthusiasm", shelf: "shows", year: "2000–2024", rating: 8.8, badge: null, kind: "series" },
  { id: "tt0412142", name: "House", shelf: "shows", year: "2004–2012", rating: 8.7, badge: null, kind: "series" },
  { id: "tt4574334", name: "Stranger Things", shelf: "shows", year: "2016–2025", rating: 8.6, badge: null, kind: "series" },
  { id: "tt2149175", name: "The Americans", shelf: "shows", year: "2013–2018", rating: 8.4, badge: null, kind: "series" },
  { id: "tt14688458", name: "Silo", shelf: "shows", year: "2023–", rating: 8.1, badge: null, kind: "series" },
  { id: "tt33332385", name: "Widow's Bay", shelf: "shows", year: "2026–", rating: 8.0, badge: null, kind: "series" },
  { id: "tt9140560", name: "WandaVision", shelf: "shows", year: "2021", rating: 7.9, badge: null, kind: "series" },
  { id: "tt26545992", name: "Lanterns", shelf: "shows", year: "2026–", rating: 7.7, badge: null, kind: "series" },
  { id: "tt0804484", name: "Isaac Asimov's Foundation", shelf: "shows", year: "2021–", rating: 7.6, badge: null, kind: "series" },
  { id: "tt11041332", name: "Yellowjackets", shelf: "shows", year: "2021–", rating: 7.6, badge: null, kind: "series" },
  { id: "tt2342499", name: "Below Deck", shelf: "shows", year: "2013–", rating: 7.5, badge: null, kind: "series" },
  { id: "tt0418372", name: "The Block", shelf: "shows", year: "2003–", rating: 6.4, badge: null, kind: "series" },
  { id: "tt3868860", name: "MAFS", shelf: "shows", year: "2014–", rating: 6.2, badge: null, kind: "series" },
  { id: "tt3469050", name: "90 Day Fiancé", shelf: "shows", year: "2014–", rating: 5.5, badge: null, kind: "series" },
  { id: "tt44877899", name: "Outside", shelf: "shows", year: "2026–", rating: 5.0, badge: null, kind: "series" },

  { id: "tt0317248", name: "City of God", shelf: "movies", year: "2002", rating: 8.6, badge: null, kind: "movie" },
  { id: "tt0034583", name: "Casablanca", shelf: "movies", year: "1942", rating: 8.5, badge: null, kind: "movie" },
  { id: "tt0082971", name: "Indiana Jones", shelf: "movies", year: "1981", rating: 8.4, badge: null, kind: "movie" },
  { id: "tt0056172", name: "Lawrence of Arabia", shelf: "movies", year: "1962", rating: 8.3, badge: null, kind: "movie" },
  { id: "tt0053291", name: "Some Like It Hot", shelf: "movies", year: "1959", rating: 8.2, badge: null, kind: "movie" },
  { id: "tt29623480", name: "The Wild Robot", shelf: "movies", year: "2024", rating: 8.2, badge: null, kind: "movie" },
  { id: "tt0083658", name: "Blade Runner", shelf: "movies", year: "1982", rating: 8.1, badge: null, kind: "movie" },
  { id: "tt2015381", name: "Guardians of the Galaxy", shelf: "movies", year: "2014", rating: 8.0, badge: null, kind: "movie" },
  { id: "tt1856101", name: "Blade Runner 2049", shelf: "movies", year: "2017", rating: 8.0, badge: null, kind: "movie" },
  { id: "tt0088846", name: "Brazil", shelf: "movies", year: "1985", rating: 7.9, badge: null, kind: "movie" },
  { id: "tt1136608", name: "District 9", shelf: "movies", year: "2009", rating: 7.9, badge: null, kind: "movie" },
  { id: "tt0088258", name: "This Is Spinal Tap", shelf: "movies", year: "1984", rating: 7.9, badge: null, kind: "movie" },
  { id: "tt14230458", name: "Poor Things", shelf: "movies", year: "2023", rating: 7.8, badge: null, kind: "movie" },
  { id: "tt9412652", name: "The Story of Everything", shelf: "movies", year: "2022", rating: 7.8, badge: null, kind: "movie" },
  { id: "tt0053472", name: "Breathless", shelf: "movies", year: "1960", rating: 7.7, badge: null, kind: "movie" },
  { id: "tt0151804", name: "Office Space", shelf: "movies", year: "1999", rating: 7.6, badge: null, kind: "movie" },
  { id: "tt0119116", name: "Fifth Element", shelf: "movies", year: "1997", rating: 7.6, badge: null, kind: "movie" },
  { id: "tt0343818", name: "iRobot", shelf: "movies", year: "2004", rating: 7.1, badge: null, kind: "movie" },
  { id: "tt0942385", name: "Tropic Thunder", shelf: "movies", year: "2008", rating: 7.1, badge: null, kind: "movie" },
  { id: "tt0134847", name: "Pitch Black", shelf: "movies", year: "2000", rating: 7.0, badge: null, kind: "movie" },
  { id: "tt0104558", name: "Super Cop", shelf: "movies", year: "1992", rating: 6.9, badge: null, kind: "movie" },
  { id: "tt0113326", name: "Rumble in the Bronx", shelf: "movies", year: "1995", rating: 6.7, badge: null, kind: "movie" },
  { id: "tt0117509", name: "Romeo and Juliet", shelf: "movies", year: "1996", rating: 6.7, badge: null, kind: "movie" },
  { id: "tt0296572", name: "Chronicles of Riddick", shelf: "movies", year: "2004", rating: 6.6, badge: null, kind: "movie" },
  { id: "tt1645170", name: "The Dictator", shelf: "movies", year: "2012", rating: 6.4, badge: null, kind: "movie" },
  { id: "tt2239822", name: "Valerian and the City of a Thousand Planets", shelf: "movies", year: "2017", rating: 6.4, badge: null, kind: "movie" },
  { id: "tt0255798", name: "The Animal", shelf: "movies", year: "2001", rating: 4.9, badge: null, kind: "movie" },
  { id: "tt14205554", name: "K-pop Demon Hunters", shelf: "movies", year: "2025", rating: null, badge: "new", kind: "movie" },
  { id: "tt2056785", name: "Wildwood", shelf: "movies", year: "2026", rating: null, badge: "soon", kind: "movie" },
  { id: "tt34890576", name: "Clayface", shelf: "movies", year: "2026", rating: null, badge: "soon", kind: "movie" },
  { id: "tt32295571", name: "Samebrain", shelf: "movies", year: "", rating: null, badge: "new", kind: "movie" },

  { id: "tt2560140", name: "Attack on Titan", shelf: "anime", year: "2013–2023", rating: 9.1, badge: null, kind: "series" },
  { id: "tt0213338", name: "Cowboy Bebop", shelf: "anime", year: "1998–1999", rating: 8.9, badge: null, kind: "series" },
  { id: "tt22248376", name: "Frieren: Beyond Journey's End", shelf: "anime", year: "2023–", rating: 8.9, badge: null, kind: "series" },
  { id: "tt12590266", name: "Cyberpunk: Edgerunners", shelf: "anime", year: "2022", rating: 8.3, badge: null, kind: "series" },
  { id: "tt30217403", name: "Dandadan", shelf: "anime", year: "2024–", rating: 8.3, badge: null, kind: "series" },
  { id: "tt13851958", name: "Vivy: Fluorite Eye's Song", shelf: "anime", year: "2021", rating: 8.2, badge: null, kind: "series" },
  { id: "tt15765670", name: "My Dress-Up Darling", shelf: "anime", year: "2022–2025", rating: 8.0, badge: null, kind: "series" },
  { id: "tt0962826", name: "Black Lagoon", shelf: "anime", year: "2006", rating: 8.0, badge: null, kind: "series" },
  { id: "tt3114390", name: "Kill la Kill", shelf: "anime", year: "2013–2014", rating: 8.0, badge: null, kind: "series" },
  { id: "tt0113568", name: "Ghost in the Shell", shelf: "anime", year: "1995", rating: 7.9, badge: null, kind: "movie" },
  { id: "tt1324968", name: "Michiko & Hatchin", shelf: "anime", year: "2008–2009", rating: 7.8, badge: null, kind: "series" },
  { id: "tt21929358", name: "Akiba Maid War", shelf: "anime", year: "2022", rating: 7.6, badge: null, kind: "series" },
  { id: "tt2230051", name: "High School DxD", shelf: "anime", year: "2012–2018", rating: 7.4, badge: null, kind: "series" },
  { id: "tt9193770", name: "Isekai Quartet", shelf: "anime", year: "2019–", rating: 7.3, badge: null, kind: "series" },
  { id: "tt7865090", name: "Darling in the Franxx", shelf: "anime", year: "2018", rating: 7.2, badge: null, kind: "series" },
  { id: "tt14153236", name: "Terminator Zero", shelf: "anime", year: "2024", rating: 7.1, badge: null, kind: "series" },

  { id: "tt2861424", name: "Rick and Morty", shelf: "cartoons", year: "2013–", rating: 9.1, badge: null, kind: "series" },
  { id: "tt0096697", name: "The Simpsons", shelf: "cartoons", year: "1989–", rating: 8.7, badge: null, kind: "series" },
  { id: "tt0121955", name: "South Park", shelf: "cartoons", year: "1997–", rating: 8.7, badge: null, kind: "series" },
  { id: "tt13309742", name: "Blue Eye Samurai", shelf: "cartoons", year: "2023–", rating: 8.7, badge: null, kind: "series" },
  { id: "tt0149460", name: "Futurama", shelf: "cartoons", year: "1999–", rating: 8.5, badge: null, kind: "series" },
  { id: "tt8101850", name: "Undone", shelf: "cartoons", year: "2019–2022", rating: 8.2, badge: null, kind: "series" },
  { id: "tt6317068", name: "Final Space", shelf: "cartoons", year: "2018–2021", rating: 8.1, badge: null, kind: "series" },
  { id: "tt8910922", name: "Solar Opposites", shelf: "cartoons", year: "2020–2025", rating: 7.9, badge: null, kind: "series" },
  { id: "tt10231312", name: "Inside Job", shelf: "cartoons", year: "2021–2022", rating: 7.7, badge: null, kind: "series" },
  { id: "tt0118375", name: "King of the Hill", shelf: "cartoons", year: "1997–", rating: 7.5, badge: null, kind: "series" },
  { id: "tt0397306", name: "American Dad!", shelf: "cartoons", year: "2005–", rating: 7.4, badge: null, kind: "series" },
  { id: "tt5363918", name: "Disenchantment", shelf: "cartoons", year: "2018–2023", rating: 7.2, badge: null, kind: "series" },
  { id: "tt37692332", name: "President Curtis", shelf: "cartoons", year: "2026–", rating: null, badge: "limited", kind: "series" },
];

const SEED_ORDER = new Map(SEED.map((title, index) => [title.id, index]));

const NO_POSTER = new Set(["tt32295571"]);

export function posterSrc(id: string, size: "small" | "medium" | "large" = "small"): string | null {
  if (!/^tt\d{5,10}$/.test(id) || NO_POSTER.has(id)) return null;
  return `https://images.metahub.space/poster/${size}/${id}/img`;
}

export function largestPosters(id: string, extras: Array<string | null | undefined> = []): string[] {
  const chain = [posterSrc(id, "large"), posterSrc(id, "medium"), posterSrc(id, "small"), ...extras];
  return chain.filter((item, index, all): item is string => Boolean(item) && all.indexOf(item) === index);
}

export function imdbUrl(id: string): string {
  return `https://www.imdb.com/title/${id}/`;
}

export function shelfLabel(shelf: Shelf): string {
  return SHELVES.find((item) => item.id === shelf)?.label ?? shelf;
}

export function compareTitles<T extends { id: string; name: string; rating: number | null }>(
  a: T,
  b: T,
): number {
  if (a.rating == null && b.rating == null) return tieBreak(a, b);
  if (a.rating == null) return 1;
  if (b.rating == null) return -1;
  if (a.rating !== b.rating) return b.rating - a.rating;
  return tieBreak(a, b);
}

function tieBreak(a: { id: string; name: string }, b: { id: string; name: string }): number {
  const ao = SEED_ORDER.get(a.id) ?? Number.MAX_SAFE_INTEGER;
  const bo = SEED_ORDER.get(b.id) ?? Number.MAX_SAFE_INTEGER;
  if (ao !== bo) return ao - bo;
  return a.name.localeCompare(b.name);
}
