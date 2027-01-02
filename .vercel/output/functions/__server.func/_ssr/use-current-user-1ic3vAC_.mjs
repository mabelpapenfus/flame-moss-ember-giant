import { o as __toESM } from "../_runtime.mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-DmTr9EvD.mjs";
import { t as authClient } from "./client-LM-FwMph.mjs";
import { Jt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/use-current-user-1ic3vAC_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function cleanImage(value) {
	if (value == null || value === "") return null;
	if (typeof value !== "string") throw new Error("That picture isn't usable.");
	const image = value.trim();
	const gif = image.startsWith("data:image/gif");
	if (gif ? image.length > 16e5 : image.length > 9e5) throw new Error(gif ? "That gif is too large. Try one under about 1 MB." : "That picture is too large.");
	if (!(image.startsWith("https://") || image.startsWith("data:image/jpeg") || image.startsWith("data:image/png") || image.startsWith("data:image/webp") || gif)) throw new Error("Use a photo or a gif, or leave the picture blank.");
	return image;
}
var bootstrapHouse = createServerFn({ method: "POST" }).handler(createSsrRpc("6445f54e728b083440066c3aae5f31ad4dcd8dbe731328dfb18c1c4ee49f6a38"));
var getAccount = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("42d3d3d7c5da8c3606b6f6bb01d5a2468982684501464f1133a9e48c3c43c27c"));
var saveProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const name = String(input?.name ?? "").trim();
	if (name.length < 1 || name.length > 80) throw new Error("Name needs 1 to 80 characters.");
	return {
		name,
		bio: String(input?.bio ?? "").trim().slice(0, 280),
		image: cleanImage(input?.image)
	};
}).handler(createSsrRpc("cbb4d647df30a87cb43d21f1feb6e31cc5a8860d1dc2d9cf5cd1dcb2a4b87ab8"));
var listUsers = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("dad9004722f130a840ee8adcb52a5f790c3eb7e4c20db5172a250489cf0a2ee1"));
var setUserRole = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const id = String(input?.id ?? "");
	const role = input?.role === "admin" ? "admin" : input?.role === "member" ? "member" : "";
	if (!id || !role) throw new Error("Pick a person and a role.");
	return {
		id,
		role
	};
}).handler(createSsrRpc("accd9bc99f7a001c0541701a8b1976b957a2e857084ece0f6dcb9d4b4b4404a5"));
var removeUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const id = String(input?.id ?? "");
	if (!id) throw new Error("Pick a person.");
	return { id };
}).handler(createSsrRpc("0570ab8aa2f0d2a49b529be721b6031c5e427693355f7cb511a684c29fb5f0a2"));
var askPasswordReset = createServerFn({ method: "POST" }).validator((input) => {
	const email = String(input?.email ?? "").trim().toLowerCase();
	if (!email.includes("@") || email.length > 180) throw new Error("Enter the account email.");
	return { email };
}).handler(createSsrRpc("edcc5c67e32dd80b5a672827960f76f34ee1f3ab2a02e52318586c0e921d5480"));
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
export { listUsers as a, setUserRole as c, getAccount as i, useCurrentUserState as l, bootstrapHouse as n, removeUser as o, createSsrRpc as r, saveProfile as s, askPasswordReset as t };
