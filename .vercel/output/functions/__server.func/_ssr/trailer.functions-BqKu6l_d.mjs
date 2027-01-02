import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/trailer.functions-BqKu6l_d.js
var findTrailer_createServerFn_handler = createServerRpc({
	id: "a854ae8348c5d9e52ce0cefcf8c188c9966a4dc12487396ed06f93d32a226815",
	name: "findTrailer",
	filename: "src/lib/trailer.functions.ts"
}, (opts) => findTrailer.__executeServer(opts));
var findTrailer = createServerFn({ method: "POST" }).validator((input) => {
	const name = String(input?.name ?? "").trim().slice(0, 120);
	const year = String(input?.year ?? "").trim().slice(0, 24);
	if (name.length < 1) throw new Error("Name a title.");
	return {
		name,
		year
	};
}).handler(findTrailer_createServerFn_handler, async ({ data }) => {
	const { readTrailer } = await import("./trailer.server-DWmovQay.mjs");
	return { videoId: await readTrailer(data.name, data.year) };
});
export { findTrailer_createServerFn_handler };
