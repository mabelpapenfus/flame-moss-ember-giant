import { useEffect, useMemo, useState } from "react";
import { SEED, type SeedTitle } from "@/lib/catalog";
import { DEMO } from "@/lib/demo-catalog";
import { loadShelf, saveShelf } from "@/lib/house.functions";
import { parseShelf, shelfHasMarks, STARTER_SOURCES, type CustomTitle, type ShelfState, type SourceLink, type Status, type ViewMode } from "@/lib/shelf-state";

export type { CustomTitle, SourceLink, Status, ViewMode };

export type HouseTitle =
  | (SeedTitle & { custom?: false; poster?: null; posterLarge?: null; posterAlt?: null; imdbUrl?: string })
  | CustomTitle;

type Persisted = ShelfState;

const STORAGE_KEY = "house-lights-v1";

const EMPTY: Persisted = {
  status: {},
  notes: {},
  stars: {},
  pinnedId: null,
  custom: [],
  removed: [],
  hideSeen: false,
  view: "program",
  sources: [],
  sourcesReady: false,
};

function withSources(state: ShelfState): ShelfState {
  if (state.sourcesReady) return state;
  return { ...state, sources: STARTER_SOURCES, sourcesReady: true };
}

export function nextStatus(status: Status): Status {
  if (status === "queue") return "watching";
  if (status === "watching") return "seen";
  return "queue";
}

export function statusLabel(status: Status): string {
  if (status === "queue") return "Queue";
  if (status === "watching") return "Watching";
  return "Seen";
}

function catalogOf(demo: boolean, library: "house" | "own"): SeedTitle[] {
  if (demo) return DEMO;
  if (library === "house") return SEED;
  return [];
}

function rememberedShelf(): ShelfState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = parseShelf(JSON.parse(raw));
    return shelfHasMarks(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function useHouse(options?: { demo?: boolean }) {
  const demo = options?.demo === true;
  const [data, setData] = useState<Persisted>(EMPTY);
  const [library, setLibrary] = useState<"house" | "own">("own");
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(false);

  useEffect(() => {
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
        if (remote.state && (shelfHasMarks(remote.state) || !remembered)) {
          setData(withSources(remote.state));
        } else if (remembered) {
          const imported = withSources(remembered);
          setData(imported);
          await saveShelf({ data: imported });
          localStorage.removeItem(STORAGE_KEY);
        } else {
          setData(withSources(remote.state ?? EMPTY));
        }
        if (!cancel) setCanSave(true);
      } catch {
        // Leave the shelf unsaved. Writing an empty queue here would wipe the admin.
        if (!cancel) setCanSave(false);
      }
      if (!cancel) setReady(true);
    })();
    return () => {
      cancel = true;
    };
  }, [demo]);

  useEffect(() => {
    if (!ready || !canSave) return;
    const handle = setTimeout(() => {
      void saveShelf({ data }).catch(() => {});
    }, 400);
    return () => clearTimeout(handle);
  }, [data, ready, canSave]);

  const titles = useMemo<HouseTitle[]>(() => {
    const catalog = catalogOf(demo, library);
    const catalogIds = new Set(catalog.map((item) => item.id));
    const removed = new Set(data.removed);
    const custom = data.custom.filter((item) => {
      if (removed.has(item.id)) return false;
      // A member's own shelf can hold a title the house catalog also has.
      if (!demo && library === "own") return true;
      return !catalogIds.has(item.id);
    });
    return [...catalog.filter((item) => !removed.has(item.id)), ...custom];
  }, [demo, data.custom, data.removed, library]);

  const counts = useMemo(() => {
    const tally = { queue: 0, watching: 0, seen: 0 };
    for (const title of titles) tally[data.status[title.id] ?? "queue"] += 1;
    return tally;
  }, [titles, data.status]);

  function statusOf(id: string): Status {
    return data.status[id] ?? "queue";
  }

  function setStatus(id: string, status: Status) {
    setData((current) => {
      const next = { ...current, status: { ...current.status, [id]: status } };
      if (status === "seen" && current.pinnedId === id) next.pinnedId = null;
      return next;
    });
  }

  return {
    ready,
    library,
    titles,
    counts,
    notes: data.notes,
    starsOf(id: string) {
      return data.stars[id] ?? 0;
    },
    pinnedId: data.pinnedId,
    hideSeen: data.hideSeen,
    view: data.view,
    customIds: useMemo(() => new Set(data.custom.map((item) => item.id)), [data.custom]),
    statusOf,
    setStatus,
    cycleStatus(id: string) {
      setStatus(id, nextStatus(statusOf(id)));
    },
    setNote(id: string, note: string) {
      setData((current) => ({ ...current, notes: { ...current.notes, [id]: note.slice(0, 500) } }));
    },
    setStars(id: string, value: number) {
      setData((current) => {
        const stars = { ...current.stars };
        const stepped = Math.round(value * 2) / 2;
        if (stepped >= 0.5 && stepped <= 5) stars[id] = stepped;
        else delete stars[id];
        return { ...current, stars };
      });
    },
    pin(id: string) {
      setData((current) => ({ ...current, pinnedId: current.pinnedId === id ? null : id }));
    },
    setPinned(id: string | null) {
      setData((current) => ({ ...current, pinnedId: id }));
    },
    setHideSeen(hideSeen: boolean) {
      setData((current) => ({ ...current, hideSeen }));
    },
    setView(view: ViewMode) {
      setData((current) => ({ ...current, view }));
    },
    addCustom(title: Omit<CustomTitle, "custom">) {
      setData((current) => {
        const removed = current.removed.filter((id) => id !== title.id);
        const blockedByCatalog = catalogOf(demo, library).some((item) => item.id === title.id);
        if (current.custom.some((item) => item.id === title.id) || blockedByCatalog) {
          return { ...current, removed };
        }
        return { ...current, removed, custom: [...current.custom, { ...title, custom: true }] };
      });
    },
    erase(id: string) {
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
          pinnedId: current.pinnedId === id ? null : current.pinnedId,
        };
      });
    },
    sources: data.sources,
    addSource(label: string, url: string) {
      const id = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `src-${Date.now()}`;
      setData((current) => ({
        ...current,
        sourcesReady: true,
        sources: [...current.sources, { id, label: label.trim().slice(0, 80) || url, url }],
      }));
    },
    updateSource(id: string, label: string, url: string) {
      setData((current) => ({
        ...current,
        sources: current.sources.map((item) =>
          item.id === id ? { ...item, label: label.trim().slice(0, 80) || url, url } : item,
        ),
      }));
    },
    duplicateSource(id: string) {
      setData((current) => {
        const index = current.sources.findIndex((item) => item.id === id);
        const item = current.sources[index];
        if (!item) return current;
        const copyId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `src-${Date.now()}`;
        const copy = { ...item, id: copyId, label: `${item.label} copy`.slice(0, 80) };
        const sources = [...current.sources];
        sources.splice(index + 1, 0, copy);
        return { ...current, sources };
      });
    },
    removeSource(id: string) {
      setData((current) => ({
        ...current,
        sourcesReady: true,
        sources: current.sources.filter((item) => item.id !== id),
      }));
    },
  };
}
