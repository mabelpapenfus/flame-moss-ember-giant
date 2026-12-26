import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CvZbC7-A.mjs";
import { n as parseShelf, r as shelfHasMarks } from "./shelf-state-BLKTYdvo.mjs";
// node_modules/.nitro/vite/services/ssr/assets/house.functions-B7TPmTxD.js
var loadShelf_createServerFn_handler = createServerRpc({
	id: "99a3c7d52991cc98122f26ecdfd169915273167a6152c6e1800b1dffd69ba477",
	name: "loadShelf",
	filename: "src/lib/house.functions.ts"
}, (opts) => loadShelf.__executeServer(opts));
var loadShelf = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(loadShelf_createServerFn_handler, async ({ context }) => {
	const { libraryFor } = await import("./account.server-4N8vMc5s.mjs");
	const { getSql } = await import("./db-B9aaTg7o.mjs").then((n) => n.t).then((n) => n.t);
	const library = await libraryFor(context.userId);
	const raw = (await (await getSql())`
      select state from shelf where user_id = ${context.userId}
    `)[0]?.state;
	if (raw == null) return {
		state: null,
		library
	};
	try {
		return {
			state: parseShelf(typeof raw === "string" ? JSON.parse(raw) : raw),
			library
		};
	} catch {
		return {
			state: null,
			library
		};
	}
});
var saveShelf_createServerFn_handler = createServerRpc({
	id: "15e97825caf7047eba9ae0f203eac979b10be57bf56a9d13f9f2c74dff279a32",
	name: "saveShelf",
	filename: "src/lib/house.functions.ts"
}, (opts) => saveShelf.__executeServer(opts));
var saveShelf = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => parseShelf(input)).handler(saveShelf_createServerFn_handler, async ({ context, data }) => {
	const { getSql } = await import("./db-B9aaTg7o.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	const rows = await sql`
      select state from shelf where user_id = ${context.userId}
    `;
	let next = data;
	const raw = rows[0]?.state;
	if (raw != null) try {
		const existing = parseShelf(typeof raw === "string" ? JSON.parse(raw) : raw);
		if (shelfHasMarks(existing) && !shelfHasMarks(data)) next = {
			...existing,
			view: data.view,
			hideSeen: existing.hideSeen,
			sources: data.sources.length > 0 ? data.sources : existing.sources,
			sourcesReady: existing.sourcesReady || data.sourcesReady
		};
	} catch {}
	await sql`
      insert into shelf (user_id, state, updated_at)
      values (${context.userId}, ${JSON.stringify(next)}::jsonb, now())
      on conflict (user_id) do update set state = excluded.state, updated_at = now()
    `;
	return { ok: true };
});
export { loadShelf_createServerFn_handler, saveShelf_createServerFn_handler };
