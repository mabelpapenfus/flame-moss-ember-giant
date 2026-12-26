import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { parseShelf, shelfHasMarks, type ShelfState } from "@/lib/shelf-state";

export type { ShelfState };

export type ShelfLoad = {
  state: ShelfState | null;
  library: "house" | "own";
};

export const loadShelf = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<ShelfLoad> => {
    const { libraryFor } = await import("@/lib/account.server");
    const { getSql } = await import("@/lib/db");
    const library = await libraryFor(context.userId);
    const sql = await getSql();
    const rows = await sql<{ state: unknown }>`
      select state from shelf where user_id = ${context.userId}
    `;
    const raw = rows[0]?.state;
    if (raw == null) return { state: null, library };
    try {
      return { state: parseShelf(typeof raw === "string" ? JSON.parse(raw) : raw), library };
    } catch {
      return { state: null, library };
    }
  });

export const saveShelf = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => parseShelf(input))
  .handler(async ({ context, data }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ state: unknown }>`
      select state from shelf where user_id = ${context.userId}
    `;
    let next = data;
    const raw = rows[0]?.state;
    if (raw != null) {
      try {
        const existing = parseShelf(typeof raw === "string" ? JSON.parse(raw) : raw);
        // A blank client (failed load, or a member shell) must not erase the admin queue.
        if (shelfHasMarks(existing) && !shelfHasMarks(data)) {
          next = {
            ...existing,
            view: data.view,
            hideSeen: existing.hideSeen,
            sources: data.sources.length > 0 ? data.sources : existing.sources,
            sourcesReady: existing.sourcesReady || data.sourcesReady,
          };
        }
      } catch {
        /* keep the incoming shelf */
      }
    }
    await sql`
      insert into shelf (user_id, state, updated_at)
      values (${context.userId}, ${JSON.stringify(next)}::jsonb, now())
      on conflict (user_id) do update set state = excluded.state, updated_at = now()
    `;
    return { ok: true as const };
  });
