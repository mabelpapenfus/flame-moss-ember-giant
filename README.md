# House Lights

A private cinema queue. Shows, movies, anime, and cartoons, with posters, notes, a half-star rating, a tonight pick, and a trailer on every title.

![Sign-in](docs/landing.png)

## App cover

The social card is a 1200×630 neon marquee. It lives at [`public/og.jpg`](public/og.jpg) and is what link previews use.

![House Lights cover](public/og.jpg)

The signed-in app (and the demo) opens on the shelves. The highest title still in the queue is pinned as tonight.

![Shelves](docs/shelves.png)

## Color and type

Midnight ink, hot pink, and violet. Tokens live in [`src/styles.css`](src/styles.css). Display type is [Syne](https://fonts.google.com/specimen/Syne). Everything else is [Outfit](https://fonts.google.com/specimen/Outfit), loaded from Google Fonts in [`src/routes/__root.tsx`](src/routes/__root.tsx).

![Palette and type](docs/brand.png)

| Token | Hex | Use |
| --- | --- | --- |
| `bg` | `#07040f` | Page ink |
| `surface` | `#140a22` | Cards, dialogs |
| `surface-2` | `#211232` | Fields, chips |
| `fg` | `#f7f0ff` | Text |
| `muted` | `#b7a4cf` | Secondary text |
| `pink` | `#ff3d9a` | Actions, selection, focus |
| `violet` | `#b07cff` | Eyebrows, ratings |
| `line` | `#3c255c` | Borders |
| `up` | `#3dd68c` | Source is up |
| `warn` | `#f5c451` | Source is flaky |
| `down` | `#ff5d73` | Source is down |

Theme color for the browser chrome is `#07040f`.

## What you can do

- Keep four shelves: Shows, Movies, Anime, Cartoons.
- Move a title between Queue, Watching, and Seen. Pin one as tonight. Hide Seen.
- Switch the shelf between Program (rows), Posters, and Sources.
- Rate a title in half stars from 0.5 to 5, with the number beside the stars. IMDb's score stays separate.
- Add a note, erase a title (with a confirm), and open the poster full screen.
- Add a title by searching IMDb. Year, rating, plot, and poster fill in. Fuzzy match ranks the suggestions.
- Watch the trailer in the details card. The player can go full screen without restarting, and the timestamp stays.
- Dismiss the welcome note. Admins can hide it or rewrite the copy for everyone.
- Sign in with Google, X, or email and password. Profile fields, including a GIF avatar, save as you edit.
- Open a Watching menu in the header when something is in progress. Each title jumps straight into its details.
- Try the whole thing from **Demo** on the sign-in page. Nothing is written down.

## How a visit works

```text
/login  →  Google, X, or email
             │
             ▼
           /            signed-in shelves
           /demo        same UI, memory only
           /account     name, bio, avatar
           /admin       members and roles
```

1. [`src/routes/index.tsx`](src/routes/index.tsx) renders `HouseApp`. Until a session resolves it says "Checking the door…". After an explicit sign-out it says "Logging out…" and stays on the sign-in form.
2. `useHouse` loads that user's shelf. Admins get the shared house catalog ([`SEED`](src/lib/catalog.ts)). Everyone else gets an empty catalog plus the titles they add.
3. Status, notes, stars, pins, custom titles, and removals are one JSON document. Edits debounce into `saveShelf`.
4. Opening a title asks `findTrailer` for a YouTube id, then mounts one player. Full screen only changes the frame around that same player.
5. The welcome note is one global row. Closing it on your machine does not hide it for anyone else. An admin edit does.

Demo skips steps 2 and 3. It seeds from [`DEMO`](src/lib/demo-catalog.ts) (six titles on each shelf) and keeps edits in component state. A reload restores the original shelf. The welcome editor and source checks still run, but they do not write your user row.

## Where things live

| Path | What it is |
| --- | --- |
| [`src/routes`](src/routes) | File routes: `/`, `/login`, `/demo`, `/account`, `/admin`, `/reset-password/$token`, `/api/auth/$` |
| [`src/components/house`](src/components/house) | Shelves, posters, details, welcome note, add-title, sources |
| [`src/lib/catalog.ts`](src/lib/catalog.ts) | Shelf ids, the house seed (~75 titles), poster URLs, sort |
| [`src/lib/demo-catalog.ts`](src/lib/demo-catalog.ts) | The 24-title demo shelf |
| [`src/lib/plots.ts`](src/lib/plots.ts) | Blurbs for seeded titles |
| [`src/lib/house-store.ts`](src/lib/house-store.ts) | Client shelf state, including the demo branch |
| [`src/lib/shelf-state.ts`](src/lib/shelf-state.ts) | The JSON shape and the starter source links |
| [`src/lib/house.functions.ts`](src/lib/house.functions.ts) | Load and save the shelf |
| [`src/lib/imdb.functions.ts`](src/lib/imdb.functions.ts) | Search and autofill |
| [`src/lib/trailer.server.ts`](src/lib/trailer.server.ts) | Trailer lookup and cache |
| [`src/lib/notice.server.ts`](src/lib/notice.server.ts) | Welcome copy |
| [`src/lib/account.server.ts`](src/lib/account.server.ts) | Profile, roles, house vs own library |
| [`src/lib/auth`](src/lib/auth) | Better Auth, Google/X broker, sign-out marker |
| [`src/lib/db.ts`](src/lib/db.ts) | PGLite in dev, Neon when `DATABASE_URL` is set |
| [`migrations`](migrations) | SQL applied on boot |
| [`public/og.jpg`](public/og.jpg) | Cover image |
| [`public/favicon.svg`](public/favicon.svg) | Icon |
| [`src/lib/og/site.json`](src/lib/og/site.json) | OG title (`House Lights`) |

## Data

One database. Locally that is a PGLite file. In production, `DATABASE_URL` points at Neon. [`src/lib/db.ts`](src/lib/db.ts) runs the SQL in [`migrations`](migrations) and records them in `_migrations`.

| Table | Rows |
| --- | --- |
| `user`, `session`, `account`, `verification` | Better Auth |
| `profile` | `user_id`, bio, `role` (`admin` or `member`), avatar, X handle |
| `shelf` | One JSON document per user |
| `house_notice` | Singleton `welcome`: `visible` + body, max 800 characters |
| `trailer_cache` | `title_key` → YouTube `video_id`. Hits last 30 days, misses 12 hours |
| `source_health` | Last check of a source URL. Fresh for 6 hours |
| `reset_link` | Latest password-reset URL for an email |

`shelf.state` is parsed by `parseShelf` before it is trusted:

```ts
{
  status: { [imdbId]: "queue" | "watching" | "seen" },
  notes: { [imdbId]: string },      // max 500 chars
  stars: { [imdbId]: number },      // 0.5–5, halves only
  pinnedId: string | null,
  custom: CustomTitle[],            // titles the user added
  removed: string[],                // seed ids they erased
  hideSeen: boolean,
  view: "program" | "posters" | "sources",
  sources: { id, label, url }[],
  sourcesReady: boolean
}
```

A save that arrives empty will not wipe a shelf that already has marks. That guard is in `saveShelf`. Avatars are stored on `profile`, not in the session cookie, so a large image cannot blow the cookie limit.

The house catalog is not a table. It is the `SEED` array. Removing a seed title records its id in `removed`. Adding one appends to `custom`. Member libraries start blank; only `custom` titles show up.

Posters for a `tt…` id come from Metahub, largest first:

```text
https://images.metahub.space/poster/{large|medium|small}/{imdbId}/img
```

Titles with no art (and a failed image) fall back to the film-strip silhouette in [`src/components/house/poster.tsx`](src/components/house/poster.tsx). Clicking a filler still opens the details card.

## API

The app does not expose a public REST catalog. UI calls TanStack Start server functions. Authenticated ones use `authMiddleware`.

| Function | Method | Auth | What it does |
| --- | --- | --- | --- |
| `loadShelf` | GET | yes | `{ state, library: "house" \| "own" }` |
| `saveShelf` | POST | yes | Validates with `parseShelf`, then upserts `shelf` |
| `searchImdb` | GET | no | `{ q }` → suggestion hits. `q` is 2–80 characters. Cached 10 minutes |
| `lookupImdb` | GET | no | `{ id: "tt…" }` → year, IMDb rating, plot, posters, kind |
| `findTrailer` | POST | no | `{ name, year }` → `{ videoId }` from `trailer_cache` or YouTube |
| `getNotice` | GET | no | Welcome `{ visible, body }` |
| `saveNotice` | POST | admin | Updates the global welcome |
| `checkSources` | POST | no | `{ urls }` → up / problem / down. Cached 6 hours |
| `bootstrapHouse` | POST | no | Ensures the seeded admin exists |
| `getAccount` | GET | yes | Profile |
| `saveProfile` | POST | yes | Name, bio, avatar |
| `listUsers` | GET | admin | Members |
| `setUserRole` | POST | admin | `admin` or `member` |
| `removeUser` | POST | admin | Deletes a user |
| `askPasswordReset` | POST | no | `{ email }` → reset token when one can be issued |

Auth itself is Better Auth under `/api/auth/*` ([`src/routes/api/auth/$.ts`](src/routes/api/auth/$.ts)).

### Upstream calls

| Source | Used for |
| --- | --- |
| `https://v3.sg.media-imdb.com/suggestion/{letter}/{query}.json` | Title search. Results are re-ranked with `fuzzyScore` |
| `https://v3-cinemeta.strem.io/meta/{movie\|series}/{imdbId}.json` | Year, IMDb rating, plot, genres |
| `https://images.metahub.space/poster/{size}/{imdbId}/img` | Poster art |
| `https://www.youtube.com/youtubei/v1/search` | First `videoId` for `"{name} {year} official trailer"` |
| `https://www.youtube-nocookie.com/embed/{videoId}` | The player. `enablejsapi=1` so a size change can resume at the same time |
| `https://www.imdb.com/title/{imdbId}/` | The "IMDb" link on a card |

Source health checks `HEAD`/`GET` the URLs the user saved (the starter list is in `STARTER_SOURCES`). A source is `up`, `problem`, `down`, or `unknown`.

## Accounts

- **Google** and **X** go through the Grok auth broker. The app never holds those client secrets. Provider ids are `grok-google` and `grok-x` ([`src/lib/auth/providers.ts`](src/lib/auth/providers.ts)).
- **Email** uses Better Auth email+password. Passwords are at least 8 characters. Reset links land on `/reset-password/$token`.
- The seeded admin email is `admin@houselights.app`. The password is created in [`src/lib/admin-seed.server.ts`](src/lib/admin-seed.server.ts). That account's library is `house`, so the full seed catalog stays on it.
- Signing out sets `hl-signed-out` and ends the session. The next load does not sign the admin back in. X accounts display `@handle` rather than the broker's noreply address.
- Profile edits save on change. The line under the form reads "Saved."

## Scripts

```bash
npm run dev          # vite on 0.0.0.0:8080
npm run build        # production build, then migrations
npm run typecheck
npm test
npm run db:migrate
```

`npm run build` uses the Nitro Vercel preset. Do not ship a TanStack Start older than 1.168.60.

## Shelf rules worth knowing

- Tonight is the highest-rated title still in the queue. Pin overrides that.
- Adding into an empty shelf filter leaves the filter on All.
- Program view: the row opens details. Poster view: the poster opens details. The expand mark on a poster opens the large image.
- Half stars: click the left or right half of a star. Clicking the current value clears it. The number renders as `3.5`.
- Trailers: our fullscreen control covers YouTube's own fullscreen button (it does not work reliably inside the card). Escape or that control returns to the title. The iframe is not remounted, so playback continues.
- Welcome text the admin saves is global. A personal dismiss is local and can be undone with "Show it here again."
