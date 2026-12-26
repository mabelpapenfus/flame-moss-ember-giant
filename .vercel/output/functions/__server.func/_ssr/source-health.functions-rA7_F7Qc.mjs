import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CvZbC7-A.mjs";
// node_modules/.nitro/vite/services/ssr/assets/source-health.functions-rA7_F7Qc.js
var checkSources_createServerFn_handler = createServerRpc({
	id: "a9e242182965ce0583ad57dc7a70dddf962e1dc3ddf0acbc09177fd36fdc6a2d",
	name: "checkSources",
	filename: "src/lib/source-health.functions.ts"
}, (opts) => checkSources.__executeServer(opts));
var checkSources = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	return { urls: (Array.isArray(input?.urls) ? input.urls.filter((url) => typeof url === "string") : []).slice(0, 40) };
}).handler(checkSources_createServerFn_handler, async ({ data }) => {
	const { readSourceHealth } = await import("./source-health.server-BzmZBflN.mjs");
	return readSourceHealth(data.urls);
});
export { checkSources_createServerFn_handler };
