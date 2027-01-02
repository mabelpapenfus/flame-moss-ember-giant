import type { Badge, Kind, Shelf } from "@/lib/catalog";

export type Status = "queue" | "watching" | "seen";
export type ViewMode = "program" | "posters" | "sources";

export type SourceLink = {
  id: string;
  label: string;
  url: string;
};

export const STARTER_SOURCES: SourceLink[] = [
  { id: "src-newprimewire", label: "New Primewire", url: "https://newprimewire.org/" },
  { id: "src-streamx", label: "StreamX", url: "https://streamxtv.tech/" },
  { id: "src-hdtoday", label: "HD Today", url: "https://hdtoday.one/" },
  { id: "src-mainstream", label: "Mainstream", url: "https://mainstream.live/" },
  { id: "src-yesmovies", label: "YesMovies", url: "https://ww2.yesmovies.ag/" },
  { id: "src-animekai", label: "AnimeKai", url: "https://flixnet.site/animekai/" },
  { id: "src-kaa", label: "Kaa", url: "https://kaa.lt/" },
];

export type CustomTitle = {
  id: string;
  name: string;
  shelf: Shelf;
  year: string;
  rating: number | null;
  badge: Badge | null;
  kind: Kind;
  poster: string | null;
  posterLarge: string | null;
  posterAlt: string | null;
  imdbUrl: string | null;
  plot: string | null;
  custom: true;
};

export type ShelfState = {
  status: Record<string, Status>;
  notes: Record<string, string>;
  stars: Record<string, number>;
  pinnedId: string | null;
  custom: CustomTitle[];
  removed: string[];
  hideSeen: boolean;
  view: ViewMode;
  sources: SourceLink[];
  sourcesReady: boolean;
};

const SHELVES = new Set<Shelf>(["shows", "movies", "anime", "cartoons"]);

function isStatus(value: unknown): value is Status {
  return value === "queue" || value === "watching" || value === "seen";
}

function isCustom(value: unknown): value is CustomTitle {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<CustomTitle>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.shelf === "string" &&
    SHELVES.has(item.shelf) &&
    (item.rating == null || typeof item.rating === "number")
  );
}

function isSource(value: unknown): value is SourceLink {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<SourceLink>;
  return typeof item.id === "string" && typeof item.label === "string" && typeof item.url === "string" && item.url.startsWith("http");
}

export function parseShelf(value: unknown): ShelfState {
  const parsed = value && typeof value === "object" ? (value as Partial<ShelfState>) : {};
  const status: Record<string, Status> = {};
  if (parsed.status && typeof parsed.status === "object") {
    for (const [id, entry] of Object.entries(parsed.status)) {
      if (isStatus(entry)) status[id] = entry;
    }
  }
  const notes: Record<string, string> = {};
  if (parsed.notes && typeof parsed.notes === "object") {
    for (const [id, entry] of Object.entries(parsed.notes)) {
      if (typeof entry === "string") notes[id] = entry.slice(0, 500);
    }
  }
  const stars: Record<string, number> = {};
  if (parsed.stars && typeof parsed.stars === "object") {
    for (const [id, entry] of Object.entries(parsed.stars)) {
      if (typeof entry === "number" && entry >= 0.5 && entry <= 5) stars[id] = Math.round(entry * 2) / 2;
    }
  }
  const sources = Array.isArray(parsed.sources)
    ? parsed.sources.filter(isSource).slice(0, 80).map((item) => ({
        id: item.id.slice(0, 80),
        label: item.label.trim().slice(0, 80) || item.url,
        url: item.url.trim().slice(0, 300),
      }))
    : [];
  const view: ViewMode = parsed.view === "posters" || parsed.view === "sources" ? parsed.view : "program";
  return {
    status,
    notes,
    stars,
    pinnedId: typeof parsed.pinnedId === "string" ? parsed.pinnedId : null,
    custom: Array.isArray(parsed.custom)
      ? parsed.custom.filter(isCustom).map((item) => ({
          ...item,
          custom: true as const,
          plot: typeof item.plot === "string" ? item.plot.slice(0, 600) : null,
        }))
      : [],
    removed: Array.isArray(parsed.removed) ? parsed.removed.filter((id): id is string => typeof id === "string") : [],
    hideSeen: Boolean(parsed.hideSeen),
    view,
    sources,
    sourcesReady: parsed.sourcesReady === true || sources.length > 0,
  };
}

/** Personal marks, custom titles, and removals — not the shared starter links. */
export function shelfHasMarks(state: ShelfState): boolean {
  return (
    Object.keys(state.status).length > 0 ||
    Object.keys(state.notes).length > 0 ||
    Object.keys(state.stars).length > 0 ||
    state.custom.length > 0 ||
    state.removed.length > 0 ||
    state.pinnedId != null
  );
}
