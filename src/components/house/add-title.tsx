import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ExternalLink, Loader2, Search, X } from "lucide-react";
import { SHELVES, shelfLabel, type Kind, type Shelf } from "@/lib/catalog";
import { fuzzyScore } from "@/lib/fuzzy";
import { lookupImdb, searchImdb, type ImdbHit, type LookupTitle } from "@/lib/imdb.functions";
import { cn } from "@/lib/cn";
import type { CustomTitle } from "@/lib/house-store";
import { Poster } from "@/components/house/poster";

type Existing = { id: string; name: string; year: string; shelf: Shelf };

type Draft = {
  id: string | null;
  name: string;
  year: string;
  rating: string;
  imdbUrl: string;
  poster: string | null;
  posterLarge: string | null;
  posterAlt: string | null;
  plot: string;
  kind: Kind;
  shelf: Shelf;
  filled: boolean;
};

const EMPTY_DRAFT = (shelf: Shelf): Draft => ({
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
  filled: false,
});

function parseRating(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0 || num > 10) return null;
  return Math.round(num * 10) / 10;
}

function guessShelf(title: LookupTitle, preferred: Shelf | "all"): Shelf {
  if (preferred !== "all") return preferred;
  const genres = title.genres.map((genre) => genre.toLowerCase());
  const animated = genres.includes("animation") || genres.includes("anime");
  const japan = title.country.toLowerCase().includes("japan");
  if (animated && (japan || genres.includes("anime"))) return "anime";
  if (animated) return "cartoons";
  return title.kind === "movie" ? "movies" : "shows";
}

export function AddTitle({
  open,
  preferredShelf,
  existing,
  onClose,
  onAdd,
  onOpenExisting,
}: {
  open: boolean;
  preferredShelf: Shelf | "all";
  existing: Existing[];
  onClose: () => void;
  onAdd: (title: Omit<CustomTitle, "custom">) => void;
  onOpenExisting: (id: string) => void;
}) {
  const titleId = useId();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const seq = useRef(0);
  const lockQuery = useRef(false);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT(preferredShelf === "all" ? "movies" : preferredShelf));
  const [hits, setHits] = useState<ImdbHit[]>([]);
  const [searching, setSearching] = useState(false);
  const [lookupBusy, setLookupBusy] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [filledKey, setFilledKey] = useState(0);
  const [allowManual, setAllowManual] = useState(false);

  const existingIds = useMemo(() => new Set(existing.map((item) => item.id)), [existing]);

  useEffect(() => {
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

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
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
      searchImdb({ data: { q } })
        .then((result) => {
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
        })
        .catch(() => {
          if (ticket !== seq.current) return;
          setHits([]);
          setError("IMDb search is unreachable right now.");
        })
        .finally(() => {
          if (ticket === seq.current) setSearching(false);
        });
    }, 220);
    return () => window.clearTimeout(handle);
  }, [query, open]);

  useEffect(() => {
    if (!listOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setListOpen(false);
    };
    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, [listOpen]);

  const localHits = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    return existing
      .map((item) => ({ item, score: fuzzyScore(q, item.name) }))
      .filter((item) => item.score >= 58)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [existing, query]);

  const remoteHits = hits.filter((hit) => !localHits.some((local) => local.item.id === hit.id));
  const optionCount = localHits.length + remoteHits.length;

  async function applyHit(hit: ImdbHit) {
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
    const result = await lookupImdb({
      data: {
        id: hit.id,
        kind: hit.kind,
        nameHint: hit.name,
        yearHint: hit.year,
        posterHint: hit.poster,
      },
    }).catch(() => ({ ok: false as const, error: "Couldn't reach IMDb." }));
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
        filled: true,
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
      filled: true,
    }));
    setMessage(
      title.rating == null
        ? "Linked on IMDb. No public score yet, so it will show as New."
        : "Year, score, and IMDb link filled together.",
    );
    setFilledKey((value) => value + 1);
  }

  async function resolveBest(name: string): Promise<ImdbHit | null> {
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

  async function onSubmit(event: FormEvent) {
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

    let next = { ...draft, name };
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
        const looked = await lookupImdb({
          data: {
            id: best.id,
            kind: best.kind,
            nameHint: best.name,
            yearHint: best.year,
            posterHint: best.poster,
          },
        }).catch(() => null);
        setLookupBusy(false);
        if (looked && looked.ok) {
          next = {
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
            filled: true,
          };
        } else {
          next = {
            ...next,
            id: best.id,
            name: best.name,
            year: best.year,
            imdbUrl: `https://www.imdb.com/title/${best.id}/`,
            poster: best.poster,
            posterAlt: best.poster,
            plot: "",
            kind: best.kind === "series" ? "series" : "movie",
            filled: true,
          };
        }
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
      plot: next.plot.trim() || null,
    });
    onClose();
  }

  function onTitleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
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
      if (remote) void applyHit(remote);
    }
  }

  if (!open) return null;

  let optionIndex = -1;

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-bg/80 p-3 sm:items-center">
      <button className="absolute inset-0" aria-label="Close add title" onClick={onClose} />
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onSubmit={onSubmit}
        className="relative z-10 max-h-screen w-full max-w-xl overflow-y-auto rounded-xl border border-line bg-surface p-4 shadow-neon sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-widest text-pink uppercase">New title</p>
            <h2 id={titleId} className="font-display text-2xl font-bold">
              Add to the shelf
            </h2>
          </div>
          <button type="button" className="min-h-11 min-w-11 rounded-md text-muted" onClick={onClose} aria-label="Close">
            <X className="mx-auto size-5" />
          </button>
        </div>

        <div ref={rootRef} className="relative">
          <label className="mb-2 block text-sm text-muted" htmlFor={`${titleId}-input`}>
            Title
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
            <input
              id={`${titleId}-input`}
              role="combobox"
              aria-expanded={listOpen}
              aria-controls={listId}
              aria-autocomplete="list"
              autoFocus
              value={query}
              placeholder="Start typing a name"
              onChange={(event) => {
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
                  posterAlt: null,
                }));
                setMessage("");
              }}
              onFocus={() => {
                if (optionCount > 0) setListOpen(true);
              }}
              onKeyDown={onTitleKeyDown}
              className="min-h-11 w-full rounded-md border border-line bg-surface-2 pr-10 pl-10 text-fg outline-none"
            />
            {searching || lookupBusy ? (
              <Loader2 className="absolute top-1/2 right-3 size-4 -translate-y-1/2 animate-spin text-pink" />
            ) : null}
          </div>

          {listOpen && (optionCount > 0 || error) ? (
            <ul
              id={listId}
              role="listbox"
              className="absolute z-20 mt-2 max-h-80 w-full overflow-y-auto rounded-md border border-line bg-surface-2 p-1 shadow-neon"
            >
              {localHits.map(({ item }) => {
                optionIndex += 1;
                const selected = optionIndex === highlight;
                const index = optionIndex;
                return (
                  <li key={`local-${item.id}`} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      className={cn(
                        "flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-2 text-left",
                        selected && "bg-bg",
                      )}
                      onMouseEnter={() => setHighlight(index)}
                      onClick={() => {
                        onOpenExisting(item.id);
                        onClose();
                      }}
                    >
                      <Poster id={item.id} name={item.name} className="w-10 shrink-0 rounded-sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{item.name}</span>
                        <span className="block text-sm text-muted">
                          {item.year ? `${item.year} · ` : ""}
                          {shelfLabel(item.shelf)} · On your shelf
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
              {remoteHits.map((hit) => {
                optionIndex += 1;
                const selected = optionIndex === highlight;
                const index = optionIndex;
                const owned = existingIds.has(hit.id);
                return (
                  <li key={hit.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      className={cn(
                        "flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-2 text-left",
                        selected && "bg-bg",
                      )}
                      onMouseEnter={() => setHighlight(index)}
                      onClick={() => void applyHit(hit)}
                    >
                      <Poster
                        id={hit.id}
                        name={hit.name}
                        src={hit.poster}
                        fallback={hit.poster}
                        className="w-10 shrink-0 rounded-sm"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{hit.name}</span>
                        <span className="block truncate text-sm text-muted">
                          {[hit.year, hit.kindLabel, hit.cast].filter(Boolean).join(" · ")}
                          {owned ? " · On your shelf" : ""}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
              {optionCount === 0 && error ? <li className="px-3 py-3 text-sm text-muted">{error}</li> : null}
            </ul>
          ) : null}
        </div>

        <div key={filledKey} className={cn("mt-4 grid gap-3 sm:grid-cols-3", draft.filled && "just-filled rounded-md")}>
          <Field label="Year" value={draft.year} busy={lookupBusy} onChange={(year) => setDraft((current) => ({ ...current, year }))} />
          <Field
            label="IMDb score"
            value={draft.rating}
            busy={lookupBusy}
            inputMode="decimal"
            onChange={(rating) => setDraft((current) => ({ ...current, rating }))}
          />
          <label className="block text-sm text-muted">
            IMDb link
            <span className="mt-2 flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface-2 px-3">
              <input
                value={draft.imdbUrl}
                disabled={lookupBusy}
                onChange={(event) => setDraft((current) => ({ ...current, imdbUrl: event.target.value }))}
                placeholder={lookupBusy ? "Pulling…" : "https://www.imdb.com/title/…"}
                className="w-full min-w-0 bg-transparent text-sm text-fg outline-none"
              />
              {draft.imdbUrl ? (
                <a href={draft.imdbUrl} target="_blank" rel="noreferrer" aria-label="Open IMDb link" className="text-pink">
                  <ExternalLink className="size-4" />
                </a>
              ) : null}
            </span>
          </label>
        </div>
        <p className="mt-2 min-h-5 text-sm text-violet">{lookupBusy ? "Pulling year, score, and IMDb link…" : message}</p>
        {draft.plot ? <p className="mt-2 text-sm text-muted">{draft.plot}</p> : null}

        <fieldset className="mt-3">
          <legend className="mb-2 text-sm text-muted">Shelf</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SHELVES.map((shelf) => (
              <button
                key={shelf.id}
                type="button"
                aria-pressed={draft.shelf === shelf.id}
                onClick={() => setDraft((current) => ({ ...current, shelf: shelf.id }))}
                className={cn(
                  "min-h-11 rounded-md border px-2 text-sm font-medium",
                  draft.shelf === shelf.id ? "border-pink bg-pink text-bg" : "border-line bg-surface-2 text-fg",
                )}
              >
                {shelf.label}
              </button>
            ))}
          </div>
        </fieldset>

        {error ? <p className="mt-3 text-sm text-pink">{error}</p> : null}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="min-h-11 rounded-md border border-line px-4 text-sm font-medium">
            Cancel
          </button>
          <button
            type="submit"
            disabled={lookupBusy}
            className="min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg disabled:opacity-60"
          >
            {lookupBusy ? "Checking IMDb…" : "Add to shelf"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  busy,
  onChange,
  inputMode,
}: {
  label: string;
  value: string;
  busy: boolean;
  onChange: (value: string) => void;
  inputMode?: "decimal";
}) {
  return (
    <label className="block text-sm text-muted">
      {label}
      <input
        value={value}
        disabled={busy}
        inputMode={inputMode}
        placeholder={busy ? "Pulling…" : "—"}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-md border border-line bg-surface-2 px-3 text-fg outline-none"
      />
    </label>
  );
}
