import { Link } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import {
  Clapperboard,
  ExternalLink,
  Eye,
  EyeOff,
  LayoutGrid,
  LayoutList,
  Link2,
  Maximize,
  Minimize2,
  Pin,
  Plus,
  Search,
  Shuffle,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { compareTitles, imdbUrl, largestPosters, SHELVES, shelfLabel, type Badge, type Shelf } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { nextStatus, statusLabel, useHouse, type HouseTitle, type Status } from "@/lib/house-store";
import { AddTitle } from "@/components/house/add-title";
import { ImageZoom } from "@/components/house/image-zoom";
import { Poster } from "@/components/house/poster";
import { SourcesPanel } from "@/components/house/sources-panel";
import { getAccount, type AccountView } from "@/lib/account.functions";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState, useDoorCheck } from "@/lib/auth/use-current-user";
import { plotFor } from "@/lib/plots";
import { findTrailer } from "@/lib/trailer.functions";
import { WelcomeNote } from "@/components/house/welcome-note";

type ShelfFilter = Shelf | "all";

function scoreText(title: { rating: number | null; badge: Badge | null }): string {
  if (title.rating != null) return title.rating.toFixed(1);
  if (title.badge === "soon") return "Soon";
  if (title.badge === "limited") return "Ltd";
  if (title.badge === "new") return "New";
  return "—";
}

function isCustom(title: HouseTitle): title is HouseTitle & { custom: true } {
  return Boolean(title.custom);
}

function blurb(title: HouseTitle): string {
  return plotFor(title.id, isCustom(title) ? title.plot : null);
}

function posterChain(title: HouseTitle): string[] {
  const extras = isCustom(title) ? [title.posterLarge, title.poster, title.posterAlt] : [];
  return largestPosters(title.id, extras);
}

function artOf(title: HouseTitle, size: "small" | "medium") {
  if (isCustom(title)) {
    const preferred = size === "medium" ? title.posterLarge || title.poster : title.poster;
    return { src: preferred, fallback: title.posterAlt };
  }
  return { src: null, fallback: null };
}

function linkOf(title: HouseTitle): string | null {
  if (isCustom(title)) return title.imdbUrl;
  return imdbUrl(title.id);
}

export function HouseApp({ demo = false }: { demo?: boolean }) {
  const { user, waiting, optedOut } = useDoorCheck();
  if (demo) return <HouseMain demo />;
  if (waiting) return <HouseWait label={optedOut ? "Logging out…" : "Checking the door…"} />;
  if (!user) return <RedirectToSignIn />;
  return <HouseMain />;
}

function AccountChip({ demo = false }: { demo?: boolean }) {
  const { user } = useCurrentUserState();
  const [account, setAccount] = useState<AccountView | null>(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  useEffect(() => {
    if (demo) return;
    void getAccount()
      .then(setAccount)
      .catch(() => setAccount(null));
  }, [demo]);
  if (demo) {
    return (
      <Link to="/login" className="inline-flex h-9 items-center rounded-md border border-line px-3 text-sm font-semibold text-pink">
        Sign in
      </Link>
    );
  }
  const name = account?.name || user?.displayName || "Account";
  const initial = name.trim().charAt(0).toUpperCase() || "H";
  const image = account?.image ?? null;
  return (
    <div className="flex h-9 items-center">
      <div className="flex h-9 items-center rounded-md border border-line bg-surface pr-3 pl-1.5">
        {image ? (
          <button
            type="button"
            onClick={() => setPhotoOpen(true)}
            aria-label={`View photo of ${name}`}
            className="grid size-7 place-items-center"
          >
            <img src={image} alt="" className="size-6 rounded-full object-cover" />
          </button>
        ) : (
          <span className="grid size-6 place-items-center rounded-full bg-surface-2 font-display text-xs font-bold text-pink">
            {initial}
          </span>
        )}
        <Link to="/account" aria-label="Your profile" className="max-w-36 truncate pl-1.5 text-sm font-semibold">
          {name}
        </Link>
      </div>
      {photoOpen && image ? <ImageZoom src={image} alt={`${name} photo`} onClose={() => setPhotoOpen(false)} /> : null}
    </div>
  );
}

function HouseWait({ label }: { label: string }) {
  return (
    <main className="mx-auto grid min-h-screen max-w-6xl place-items-center px-4">
      <p className="text-muted">{label}</p>
    </main>
  );
}

function HouseMain({ demo = false }: { demo?: boolean }) {
  const house = useHouse({ demo });
  const [shelf, setShelf] = useState<ShelfFilter>("all");
  const [query, setQuery] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [addShelf, setAddShelf] = useState<ShelfFilter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [eraseId, setEraseId] = useState<string | null>(null);
  const [zoomId, setZoomId] = useState<string | null>(null);
  const [spunId, setSpunId] = useState<string | null>(null);
  const [watchingOpen, setWatchingOpen] = useState(false);
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    if (demo) return;
    void getAccount()
      .then((account) => setAdmin(account.role === "admin"))
      .catch(() => setAdmin(false));
  }, [demo]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return house.titles
      .filter((title) => {
        if (shelf !== "all" && title.shelf !== shelf) return false;
        if (house.hideSeen && house.statusOf(title.id) === "seen") return false;
        if (q && !title.name.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort(compareTitles);
  }, [house, shelf, query]);

  const groups = useMemo(() => {
    const q = query.trim();
    const built = SHELVES.map((item) => ({
      id: item.id,
      label: item.label,
      items: visible.filter((title) => title.shelf === item.id),
    }));
    if (shelf !== "all" || q) {
      const label = shelf === "all" ? "Matches" : shelfLabel(shelf);
      return [{ id: shelf, label, items: visible }];
    }
    if (house.library === "own") return built;
    return built.filter((group) => group.items.length > 0);
  }, [visible, shelf, query, house.library]);

  const queue = house.titles.filter((title) => house.statusOf(title.id) === "queue");
  const rankedQueue = [...queue].sort(compareTitles);
  const pinned = house.titles.find((title) => title.id === house.pinnedId) ?? null;
  const spun = house.titles.find((title) => title.id === spunId) ?? null;
  const pinnedLive = pinned && house.statusOf(pinned.id) !== "seen" ? pinned : null;
  const spunLive = spun && house.statusOf(spun.id) !== "seen" ? spun : null;
  const tonight = pinnedLive ?? spunLive ?? rankedQueue[0] ?? null;
  const tonightMode = pinnedLive ? "Pinned" : spunLive ? "Spun" : "Tonight";
  const tonightStatus = tonight ? house.statusOf(tonight.id) : "queue";
  const watchingTitles = house.titles
    .filter((title) => house.statusOf(title.id) === "watching")
    .sort(compareTitles);

  useEffect(() => {
    if (watchingTitles.length === 0) setWatchingOpen(false);
  }, [watchingTitles.length]);

  const openTitle = house.titles.find((title) => title.id === openId) ?? null;
  const eraseTitle = house.titles.find((title) => title.id === eraseId) ?? null;
  const zoomTitle = house.titles.find((title) => title.id === zoomId) ?? null;

  useEffect(() => {
    if (!openId && !eraseId && !zoomId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (zoomId) setZoomId(null);
      else if (eraseId) setEraseId(null);
      else setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, eraseId, zoomId]);

  function openAdd(next: ShelfFilter) {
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

  if (!house.ready) return <HouseWait label="Opening the shelves…" />;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-line pb-5">
        <div>
          <div className="flex items-center gap-2 text-pink">
            <Clapperboard className="size-5" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-widest uppercase">Private cinema</p>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">House Lights</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <AccountChip demo={demo} />
          <Count label="Queue" value={house.counts.queue} />
          <WatchingMenu
            count={watchingTitles.length}
            open={watchingOpen && watchingTitles.length > 0}
            onToggle={() => setWatchingOpen((open) => !open)}
          />
          <Count label="Seen" value={house.counts.seen} />
          <button
            type="button"
            onClick={() => openAdd(shelf)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-pink px-3 text-sm font-semibold text-bg"
          >
            <Plus className="size-4" />
            Add a title
          </button>
        </div>
      </header>
      {demo ? (
        <p className="mt-3 rounded-md border border-line bg-surface px-3 py-2 text-sm text-muted">
          Demo shelf. Nothing you change is kept after you leave.
        </p>
      ) : null}
      {watchingOpen && watchingTitles.length > 0 ? (
        <div className="mt-3 rounded-lg border border-violet/50 bg-surface px-3 py-1">
          <ul>
            {watchingTitles.map((title) => (
              <li key={title.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpenId(title.id)}
                  className="flex min-h-11 w-full items-center text-left text-sm font-semibold hover:text-pink"
                >
                  {title.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <section className="mt-5 rounded-xl border border-line bg-surface p-4 sm:p-5" aria-labelledby="tonight-heading">
        {tonight ? (
          <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
            <Poster
              id={tonight.id}
              name={tonight.name}
              {...artOf(tonight, "medium")}
              onExpand={posterChain(tonight).length ? () => setZoomId(tonight.id) : undefined}
              className="w-32 rounded-md shadow-neon sm:w-40"
            />
            <div className="min-w-0">
              <p id="tonight-heading" className="text-xs font-semibold tracking-widest text-violet uppercase">
                {tonightMode}
              </p>
              <h2 className="mt-1 truncate font-display text-3xl font-bold sm:text-4xl">{tonight.name}</h2>
              <p className="mt-1 text-muted">
                {shelfLabel(tonight.shelf)}
                {tonight.year ? ` · ${tonight.year}` : ""} · {scoreText(tonight)}
              </p>
              <p className="mt-1 text-sm text-muted">
                {tonightMode === "Pinned"
                  ? "Locked as tonight's pick."
                  : tonightMode === "Spun"
                    ? "Pulled from the rest of the queue."
                    : "Highest title still in the queue."}
              </p>
              {blurb(tonight) ? <p className="mt-2 line-clamp-3 text-sm text-fg">{blurb(tonight)}</p> : null}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={spin}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface-2 px-4 text-sm font-semibold"
                >
                  <Shuffle className="size-4 text-pink" />
                  Spin
                </button>
                <button
                  type="button"
                  onClick={() => house.cycleStatus(tonight.id)}
                  aria-label={`Mark ${tonight.name} as ${statusLabel(nextStatus(tonightStatus))}. Currently ${statusLabel(tonightStatus)}.`}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold",
                    tonightStatus === "watching" ? "border-violet text-violet" : "border-line text-fg",
                  )}
                >
                  {statusLabel(tonightStatus)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSpunId(null);
                    house.pin(tonight.id);
                  }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold"
                >
                  <Pin className="size-4" />
                  {house.pinnedId === tonight.id ? "Unpin" : "Pin"}
                </button>
                <button
                  type="button"
                  onClick={() => setOpenId(tonight.id)}
                  className="inline-flex min-h-11 items-center rounded-md px-4 text-sm font-semibold text-pink"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <p id="tonight-heading" className="text-xs font-semibold tracking-widest text-violet uppercase">
              Tonight
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold">The queue is clear</h2>
            <p className="mt-1 text-muted">Everything is marked seen, or the shelf is empty. Add something new.</p>
          </div>
        )}
      </section>
      <WelcomeNote admin={!demo && admin} />

      <div className="mt-5 flex flex-col gap-3">
        {house.view === "sources" ? null : (
          <div className="relative">
            <span className="sr-only">Search the shelves</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search your shelves"
              aria-label="Search your shelves"
              className={cn(
                "min-h-11 w-full rounded-md border border-line bg-surface pl-10 outline-none",
                query ? "pr-12" : "pr-3",
              )}
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-1 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center text-muted"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
        )}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {house.view === "sources" ? (
            <p className="text-sm text-muted">Sites you keep next to the shelves.</p>
          ) : (
            <div className="flex gap-2 overflow-x-auto" role="tablist" aria-label="Shelves">
              <ShelfTab active={shelf === "all"} onClick={() => setShelf("all")}>
                All
              </ShelfTab>
              {SHELVES.map((item) => (
                <ShelfTab key={item.id} active={shelf === item.id} onClick={() => setShelf(item.id)}>
                  {item.label}
                </ShelfTab>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={house.view === "program"}
              onClick={() => house.setView("program")}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium",
                house.view === "program" ? "border-pink text-pink" : "border-line text-muted",
              )}
            >
              <LayoutList className="size-4" />
              Program
            </button>
            <button
              type="button"
              aria-pressed={house.view === "posters"}
              onClick={() => house.setView("posters")}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium",
                house.view === "posters" ? "border-pink text-pink" : "border-line text-muted",
              )}
            >
              <LayoutGrid className="size-4" />
              Posters
            </button>
            <button
              type="button"
              aria-pressed={house.view === "sources"}
              onClick={() => house.setView("sources")}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium",
                house.view === "sources" ? "border-pink text-pink" : "border-line text-muted",
              )}
            >
              <Link2 className="size-4" />
              Sources
            </button>
            {house.view === "sources" ? null : (
              <button
                type="button"
                aria-pressed={house.hideSeen}
                onClick={() => house.setHideSeen(!house.hideSeen)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium",
                  house.hideSeen ? "border-violet text-violet" : "border-line text-muted",
                )}
              >
                {house.hideSeen ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                Hide seen
              </button>
            )}
          </div>
        </div>
      </div>

      {house.view === "sources" ? (
        <SourcesPanel
          sources={house.sources}
          check={!demo}
          onAdd={house.addSource}
          onUpdate={house.updateSource}
          onDuplicate={house.duplicateSource}
          onRemove={house.removeSource}
        />
      ) : groups.length === 0 || (house.library !== "own" && groups.every((group) => group.items.length === 0)) ? (
        <p className="mt-8 rounded-lg border border-line bg-surface px-4 py-8 text-center text-muted">
          Nothing on this shelf matches. Try another filter, or add a title.
        </p>
      ) : (
        groups.map((group) => (
          <section key={group.id} className="mt-6" aria-labelledby={`shelf-${group.id}`}>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 id={`shelf-${group.id}`} className="font-display text-xl font-bold">
                {group.label}
              </h2>
              <p className="text-sm text-muted">{group.items.length}</p>
            </div>
            {group.items.length === 0 ? (
              <div className="rounded-lg border border-dashed border-line px-4 py-6">
                <p className="text-sm text-muted">Nothing in {group.label} yet. Add a title and it lands here.</p>
                <SectionAdd label={group.label} onClick={() => openAdd(group.id === "all" ? shelf : group.id)} />
              </div>
            ) : house.view === "program" ? (
              <>
                <ul className="flex flex-col gap-2">
                  {group.items.map((title, index) => (
                    <ProgramRow
                      key={title.id}
                      title={title}
                      index={index}
                      status={house.statusOf(title.id)}
                      onOpen={() => setOpenId(title.id)}
                      onCycle={() => house.cycleStatus(title.id)}
                      onErase={() => setEraseId(title.id)}
                      onExpand={posterChain(title).length ? () => setZoomId(title.id) : undefined}
                    />
                  ))}
                </ul>
                <SectionAdd label={group.label} onClick={() => openAdd(group.id === "all" ? shelf : group.id)} />
              </>
            ) : (
              <>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {group.items.map((title) => (
                    <PosterCard
                      key={title.id}
                      title={title}
                      status={house.statusOf(title.id)}
                      onOpen={() => setOpenId(title.id)}
                      onCycle={() => house.cycleStatus(title.id)}
                      onErase={() => setEraseId(title.id)}
                    />
                  ))}
                </ul>
                <SectionAdd label={group.label} onClick={() => openAdd(group.id === "all" ? shelf : group.id)} />
              </>
            )}
          </section>
        ))
      )}

      <AddTitle
        open={addOpen}
        preferredShelf={addShelf}
        existing={house.titles.map((title) => ({
          id: title.id,
          name: title.name,
          year: title.year,
          shelf: title.shelf,
        }))}
        onClose={() => setAddOpen(false)}
        onAdd={(title) => {
          house.addCustom(title);
          setOpenId(title.id);
        }}
        onOpenExisting={(id) => {
          setAddOpen(false);
          setOpenId(id);
        }}
      />

      {openTitle ? (
        <Detail
          title={openTitle}
          status={house.statusOf(openTitle.id)}
          note={house.notes[openTitle.id] ?? ""}
          pinned={house.pinnedId === openTitle.id}
          onClose={() => setOpenId(null)}
          onStatus={(status) => house.setStatus(openTitle.id, status)}
          onNote={(note) => house.setNote(openTitle.id, note)}
          stars={house.starsOf(openTitle.id)}
          onRate={(value) => house.setStars(openTitle.id, value)}
          onPin={() => {
            setSpunId(null);
            house.pin(openTitle.id);
          }}
          onErase={() => setEraseId(openTitle.id)}
          onExpand={posterChain(openTitle).length ? () => setZoomId(openTitle.id) : undefined}
        />
      ) : null}
      {zoomTitle ? <PosterZoom title={zoomTitle} onClose={() => setZoomId(null)} /> : null}
      {eraseTitle ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-bg/80 p-3 sm:items-center">
          <button className="absolute inset-0" aria-label="Keep title" onClick={() => setEraseId(null)} />
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="erase-title"
            aria-describedby="erase-copy"
            className="relative z-10 w-full max-w-md rounded-xl border border-line bg-surface p-5"
          >
            <p className="text-xs font-semibold tracking-widest text-pink uppercase">Erase</p>
            <h2 id="erase-title" className="mt-1 font-display text-2xl font-bold">
              Remove {eraseTitle.name}?
            </h2>
            <p id="erase-copy" className="mt-2 text-sm text-muted">
              {demo
                ? "It leaves this demo shelf until you reload. The original shelf comes back, and nothing is saved."
                : "It leaves your shelves on this device. You can add it again later."}
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setEraseId(null)}
                className="min-h-11 rounded-md border border-line px-4 text-sm font-semibold"
              >
                Keep it
              </button>
              <button
                type="button"
                onClick={() => {
                  house.erase(eraseTitle.id);
                  setEraseId(null);
                  if (openId === eraseTitle.id) setOpenId(null);
                }}
                className="min-h-11 rounded-md bg-pink px-4 text-sm font-semibold text-bg"
              >
                Erase title
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function WatchingMenu({ count, open, onToggle }: { count: number; open: boolean; onToggle: () => void }) {
  const className = cn(
    "inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm transition-colors",
    open ? "border-violet bg-violet/15 text-violet" : "border-line bg-surface hover:border-violet",
  );
  const inner = (
    <>
      <span className={cn("text-xs tracking-widest uppercase", open ? "text-violet" : "text-muted group-hover:text-violet")}>
        Watching
      </span>
      <span className="font-display text-base font-bold text-violet tabular-nums leading-none">{count}</span>
    </>
  );
  if (count < 1) return <p className={className}>{inner}</p>;
  return (
    <button type="button" aria-expanded={open} onClick={onToggle} className={cn(className, "group")}>
      {inner}
    </button>
  );
}

function Count({ label, value, hot }: { label: string; value: number; hot?: boolean }) {
  return (
    <p className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-3 text-sm">
      <span className="text-xs tracking-widest text-muted uppercase">{label}</span>
      <span className={cn("font-display text-base font-bold tabular-nums leading-none", hot ? "text-violet" : "text-fg")}>
        {value}
      </span>
    </p>
  );
}

function ShelfTab({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "min-h-11 shrink-0 rounded-md border px-3 text-sm font-semibold",
        active ? "border-pink bg-pink text-bg" : "border-line bg-surface text-fg",
      )}
    >
      {children}
    </button>
  );
}

function Score({ title }: { title: HouseTitle }) {
  const numeric = title.rating != null;
  return (
    <span className={cn("font-display text-lg font-bold tabular-nums", numeric ? "text-pink" : "text-violet")}>
      {scoreText(title)}
    </span>
  );
}

function ProgramRow({
  title,
  index,
  status,
  onOpen,
  onCycle,
  onErase,
  onExpand,
}: {
  title: HouseTitle;
  index: number;
  status: Status;
  onOpen: () => void;
  onCycle: () => void;
  onErase: () => void;
  onExpand?: () => void;
}) {
  const art = artOf(title, "small");
  const plot = blurb(title);
  return (
    <li
      className={cn(
        "flex items-center gap-3 rounded-lg border bg-surface p-2 sm:p-3",
        status === "watching" ? "border-violet" : "border-line",
        status === "seen" && "opacity-60",
      )}
    >
      <span className="hidden w-8 shrink-0 text-center font-display text-sm text-muted tabular-nums sm:block">
        {String(index + 1).padStart(2, "0")}
      </span>
      <Poster id={title.id} name={title.name} src={art.src} fallback={art.fallback} onExpand={onExpand} className="w-12 shrink-0 rounded-sm" />
      <button type="button" onClick={onOpen} className="min-w-0 flex-1 py-2 text-left">
        <span className="block truncate font-display text-lg font-bold">{title.name}</span>
        <span className="block truncate text-sm text-muted">
          {shelfLabel(title.shelf)}
          {title.year ? ` · ${title.year}` : ""}
        </span>
        {plot ? <span className="mt-1 line-clamp-2 text-sm text-muted">{plot}</span> : null}
      </button>
      <div className="flex shrink-0 items-center gap-2">
        <Score title={title} />
        <button
          type="button"
          onClick={onCycle}
          className="inline-flex h-9 items-center rounded-md border border-line px-2.5 text-xs font-semibold tracking-wide uppercase"
          aria-label={`Mark ${title.name} as ${statusLabel(nextStatus(status))}. Currently ${statusLabel(status)}.`}
        >
          {statusLabel(status)}
        </button>
        <button
          type="button"
          onClick={onErase}
          aria-label={`Erase ${title.name}`}
          className="inline-flex size-9 items-center justify-center rounded-md border border-line text-muted"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </li>
  );
}

function PosterCard({
  title,
  status,
  onOpen,
  onCycle,
  onErase,
}: {
  title: HouseTitle;
  status: Status;
  onOpen: () => void;
  onCycle: () => void;
  onErase: () => void;
}) {
  const art = artOf(title, "medium");
  const plot = blurb(title);
  return (
    <li className={cn("rounded-lg border bg-surface p-2", status === "watching" ? "border-violet" : "border-line", status === "seen" && "opacity-60")}>
      <div className="relative">
        <Poster id={title.id} name={title.name} src={art.src} fallback={art.fallback} onPress={onOpen} className="w-full rounded-md" />
        <span className="pointer-events-none absolute top-2 right-2 rounded-sm bg-surface px-2 py-1">
          <Score title={title} />
        </span>
      </div>
      <button type="button" onClick={onOpen} className="mt-2 w-full text-left">
        <span className="block truncate font-display font-bold">{title.name}</span>
        <span className="block truncate text-sm text-muted">{title.year || shelfLabel(title.shelf)}</span>
        {plot ? <span className="mt-1 line-clamp-2 text-sm text-muted">{plot}</span> : null}
      </button>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={onCycle}
          className="min-h-11 flex-1 rounded-md border border-line text-xs font-semibold tracking-wide uppercase"
          aria-label={`Mark ${title.name} as ${statusLabel(nextStatus(status))}. Currently ${statusLabel(status)}.`}
        >
          {statusLabel(status)}
        </button>
        <button
          type="button"
          onClick={onErase}
          aria-label={`Erase ${title.name}`}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line text-muted"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </li>
  );
}

function Detail({
  title,
  status,
  note,
  stars,
  pinned,
  onClose,
  onStatus,
  onNote,
  onRate,
  onPin,
  onErase,
  onExpand,
}: {
  title: HouseTitle;
  status: Status;
  note: string;
  stars: number;
  pinned: boolean;
  onClose: () => void;
  onStatus: (status: Status) => void;
  onNote: (note: string) => void;
  onRate: (value: number) => void;
  onPin: () => void;
  onErase: () => void;
  onExpand?: () => void;
}) {
  const art = artOf(title, "medium");
  const href = linkOf(title);
  const plot = blurb(title);
  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-bg/80 p-3 sm:items-center">
      <button className="absolute inset-0" aria-label="Close details" onClick={onClose} />
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        className="relative z-10 max-h-screen w-full max-w-lg overflow-y-auto rounded-xl border border-line bg-surface p-4 sm:p-6"
      >
        <button type="button" onClick={onClose} className="absolute top-3 right-3 min-h-11 min-w-11 rounded-md text-muted" aria-label="Close">
          <X className="mx-auto size-5" />
        </button>
        <div className="grid grid-cols-[5.5rem_1fr] gap-4 sm:grid-cols-[9rem_1fr]">
          <Poster
            id={title.id}
            name={title.name}
            src={art.src}
            fallback={art.fallback}
            onExpand={onExpand}
            expandHint
            className="w-full rounded-md"
          />
          <div className="min-w-0 pt-1">
            <p className="text-xs font-semibold tracking-widest text-pink uppercase">{shelfLabel(title.shelf)}</p>
            <h2 id="detail-title" className="font-display text-2xl font-bold">
              {title.name}
            </h2>
            <p className="mt-1 text-muted">
              {title.year || "Year unknown"} · {scoreText(title)}
            </p>
            <StarRating value={stars} onChange={onRate} />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold tracking-widest text-violet uppercase">Plot</p>
          <p className="mt-1 text-sm text-fg">{plot || "No plot on file for this title."}</p>
        </div>
        <Trailer name={title.name} year={title.year} />

        <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Status">
          {(["queue", "watching", "seen"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              onClick={() => onStatus(value)}
              className={cn(
                "min-h-11 rounded-md border text-sm font-semibold",
                status === value ? "border-pink bg-pink text-bg" : "border-line text-fg",
              )}
            >
              {statusLabel(value)}
            </button>
          ))}
        </div>

        <label className="mt-4 block text-sm text-muted">
          Notes
          <textarea
            value={note}
            onChange={(event) => onNote(event.target.value)}
            rows={3}
            maxLength={500}
            className="mt-2 w-full resize-none rounded-md border border-line bg-surface-2 px-3 py-2 text-fg outline-none"
          />
        </label>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onPin}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-semibold",
              pinned ? "border-violet text-violet" : "border-line",
            )}
          >
            <Pin className="size-4" />
            {pinned ? "Unpin" : "Pin tonight"}
          </button>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold text-pink"
            >
              <ExternalLink className="size-4" />
              IMDb
            </a>
          ) : null}
          <button
            type="button"
            onClick={onErase}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold text-muted"
          >
            <Trash2 className="size-4" />
            Erase
          </button>
        </div>
      </article>
    </div>
  );
}

function SectionAdd({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Add a title to ${label}`}
      className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md border border-dashed border-line px-4 text-sm font-semibold text-pink"
    >
      <Plus className="size-4" />
      Add a title
    </button>
  );
}

function StarRating({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  function pick(next: number) {
    onChange(Math.abs(next - value) < 0.01 ? 0 : next);
  }
  return (
    <div className="mt-3">
      <p className="text-xs font-semibold tracking-wide text-muted">My rating</p>
      <div className="mt-0.5 flex w-fit items-center gap-1.5" onMouseLeave={() => setHover(0)}>
        <div className="flex" role="group" aria-label="My rating">
          {[1, 2, 3, 4, 5].map((star) => {
            const fill = Math.min(1, Math.max(0, shown - (star - 1)));
            return (
              <span key={star} className="relative grid size-8 place-items-center">
                <span className="relative size-5">
                  <Star className="size-5 text-muted" />
                  <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                    <Star className="size-5 fill-pink text-pink" />
                  </span>
                </span>
                <button
                  type="button"
                  aria-label={`${star - 0.5} stars`}
                  onMouseEnter={() => setHover(star - 0.5)}
                  onFocus={() => setHover(star - 0.5)}
                  onClick={() => pick(star - 0.5)}
                  className="absolute inset-y-0 left-0 w-1/2"
                />
                <button
                  type="button"
                  aria-label={`${star} stars`}
                  onMouseEnter={() => setHover(star)}
                  onFocus={() => setHover(star)}
                  onClick={() => pick(star)}
                  className="absolute inset-y-0 right-0 w-1/2"
                />
              </span>
            );
          })}
        </div>
        <span className="min-w-7 text-sm font-semibold text-pink tabular-nums">{shown ? shown.toFixed(1) : ""}</span>
      </div>
    </div>
  );
}

type YTPlayer = {
  getCurrentTime: () => number;
  getPlayerState: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  destroy: () => void;
};

type PlayerSnap = { time: number; state: number };

function loadYouTubeAPI() {
  const win = window as Window & {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  };
  if (win.YT?.Player) return Promise.resolve(win.YT);
  return new Promise<NonNullable<typeof win.YT>>((resolve) => {
    const previous = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (win.YT) resolve(win.YT);
    };
    if (!document.querySelector('script[data-youtube-iframe]')) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.dataset.youtubeIframe = "1";
      document.head.appendChild(tag);
    }
  });
}

function Trailer({ name, year }: { name: string; year: string }) {
  const [videoId, setVideoId] = useState<string | null | undefined>(undefined);
  const [full, setFull] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [frame, setFrame] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const sawFullscreen = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setDesktop(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    let cancel = false;
    setVideoId(undefined);
    setFull(false);
    setFrame(null);
    void findTrailer({ data: { name, year } })
      .then((result) => {
        if (!cancel) setVideoId(result.videoId);
      })
      .catch(() => {
        if (!cancel) setVideoId(null);
      });
    return () => {
      cancel = true;
    };
  }, [name, year]);

  useLayoutEffect(() => {
    if (!videoId || full) return;
    const anchor = anchorRef.current;
    if (!anchor) return;
    const update = () => {
      const rect = anchor.getBoundingClientRect();
      setFrame({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(anchor);
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [videoId, full]);

  useEffect(() => {
    if (!videoId || !hostRef.current) return;
    const host = hostRef.current;
    const mount = document.createElement("div");
    mount.className = "h-full w-full";
    host.appendChild(mount);
    let cancelled = false;
    let player: YTPlayer | null = null;
    void loadYouTubeAPI().then((YT) => {
      if (cancelled) return;
      player = new YT.Player(mount, {
        videoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          enablejsapi: 1,
          fs: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            playerRef.current = player;
            const iframe = host.querySelector("iframe");
            if (!iframe) return;
            iframe.style.position = "absolute";
            iframe.style.inset = "0";
            iframe.style.width = "100%";
            iframe.style.height = "100%";
            iframe.style.zIndex = "1";
            iframe.setAttribute(
              "allow",
              "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen",
            );
            iframe.setAttribute("allowfullscreen", "true");
          },
        },
      });
    });
    return () => {
      cancelled = true;
      playerRef.current = null;
      try {
        player?.destroy();
      } catch {
        // The player may already be gone with the dialog.
      }
      host.querySelectorAll("iframe").forEach((node) => node.remove());
      mount.remove();
    };
  }, [videoId]);

  useEffect(() => {
    if (!full) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      swallowDismiss();
      setFull(false);
    };
    const onChange = () => {
      if (!document.fullscreenElement && sawFullscreen.current) {
        sawFullscreen.current = false;
        swallowDismiss();
        setFull(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    document.addEventListener("fullscreenchange", onChange);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("fullscreenchange", onChange);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    };
  }, [full]);

  function swallowDismiss() {
    const swallow = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    window.addEventListener("click", swallow, true);
    window.addEventListener("keydown", swallow, true);
    window.setTimeout(() => {
      window.removeEventListener("click", swallow, true);
      window.removeEventListener("keydown", swallow, true);
    }, 600);
  }

  function snapshot(): PlayerSnap | null {
    const player = playerRef.current;
    if (!player) return null;
    try {
      return { time: player.getCurrentTime(), state: player.getPlayerState() };
    } catch {
      return null;
    }
  }

  function restore(saved: PlayerSnap | null) {
    const player = playerRef.current;
    if (!player || !saved) return;
    // 1 = playing, 3 = buffering. Keep that going at the same timestamp.
    if (saved.state !== 1 && saved.state !== 3) return;
    try {
      player.seekTo(saved.time, true);
      player.playVideo();
    } catch {
      // The player can be mid-resize. A later retry covers it.
    }
  }

  function keepPlaying(saved: PlayerSnap | null) {
    restore(saved);
    window.setTimeout(() => restore(saved), 120);
    window.setTimeout(() => restore(saved), 400);
  }

  function openFull() {
    const saved = snapshot();
    const box = boxRef.current;
    flushSync(() => setFull(true));
    if (box && document.fullscreenEnabled) {
      void box.requestFullscreen().then(
        () => {
          sawFullscreen.current = true;
        },
        () => {},
      );
    }
    keepPlaying(saved);
  }

  function closeFull() {
    const saved = snapshot();
    swallowDismiss();
    sawFullscreen.current = false;
    setFull(false);
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    keepPlaying(saved);
  }

  const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} official trailer`)}`;
  const player =
    videoId &&
    createPortal(
      <div
        ref={boxRef}
        style={
          full || !frame
            ? undefined
            : { top: frame.top, left: frame.left, width: frame.width, height: frame.height }
        }
        className={cn("group fixed z-[80] bg-black", full ? "inset-0" : frame ? "" : "hidden")}
      >
        <div ref={hostRef} className="absolute inset-0" />
        <button
          type="button"
          onClick={full ? closeFull : openFull}
          aria-label={full ? "Leave fullscreen" : "Fullscreen"}
          style={{ right: 22, bottom: 78, width: 52, height: 52 }}
          className={cn(
            "absolute z-20 grid place-items-center bg-black text-white",
            desktop && "pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100",
          )}
        >
          {full ? <Minimize2 className="size-5" strokeWidth={2.5} /> : <Maximize className="size-5" strokeWidth={2.5} />}
        </button>
      </div>,
      document.body,
    );

  return (
    <div className="mt-4">
      <p className="text-xs font-semibold tracking-widest text-violet uppercase">Trailer</p>
      {videoId ? <div ref={anchorRef} className="relative mt-2 aspect-video" /> : videoId === null ? (
        <a href={search} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-pink">
          Watch the trailer
        </a>
      ) : (
        <p className="mt-2 text-sm text-muted">Finding the trailer…</p>
      )}
      {player}
    </div>
  );
}

function PosterZoom({ title, onClose }: { title: HouseTitle; onClose: () => void }) {
  const sources = posterChain(title);
  const [index, setIndex] = useState(0);
  const src = sources[index];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg p-4">
      <button type="button" className="absolute inset-0" aria-label="Close poster" onClick={onClose} />
      {src ? (
        <img
          src={src}
          alt={`${title.name} poster`}
          referrerPolicy="no-referrer"
          className="relative z-10 max-h-full max-w-full cursor-pointer object-contain"
          onClick={onClose}
          onError={() => setIndex((value) => value + 1)}
        />
      ) : (
        <p className="relative z-10 text-muted">That poster didn't load.</p>
      )}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close poster"
        className="absolute top-3 right-3 z-20 flex min-h-11 min-w-11 items-center justify-center rounded-md bg-surface text-fg"
      >
        <X className="size-5" />
      </button>
    </div>
  );
}
