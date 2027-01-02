import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-DmTr9EvD.mjs";
// node_modules/.nitro/vite/services/ssr/assets/notice.functions-Bpo0Lia8.js
var getNotice_createServerFn_handler = createServerRpc({
	id: "c34ef57fe0816f00014163a5c2d5d1fb4d515429db053de2f5d281ea2feab91b",
	name: "getNotice",
	filename: "src/lib/notice.functions.ts"
}, (opts) => getNotice.__executeServer(opts));
var getNotice = createServerFn({ method: "GET" }).handler(getNotice_createServerFn_handler, async () => {
	const { readNotice } = await import("./notice.server-DeQ0DhL4.mjs");
	return readNotice();
});
var saveNotice_createServerFn_handler = createServerRpc({
	id: "ac5245c9c8466557c258bafd0fbe3bf22434e65c2588433fde5ea6ccc80bc6a2",
	name: "saveNotice",
	filename: "src/lib/notice.functions.ts"
}, (opts) => saveNotice.__executeServer(opts));
var saveNotice = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const body = String(input?.body ?? "").trim();
	if (body.length < 1 || body.length > 800) throw new Error("Keep the welcome between 1 and 800 characters.");
	return {
		visible: input?.visible !== false,
		body
	};
}).handler(saveNotice_createServerFn_handler, async ({ context, data }) => {
	const { writeNotice } = await import("./notice.server-DeQ0DhL4.mjs");
	await writeNotice(context.userId, data);
	return data;
});
export { getNotice_createServerFn_handler, saveNotice_createServerFn_handler };
