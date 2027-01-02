import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-DmTr9EvD.mjs";
// node_modules/.nitro/vite/services/ssr/assets/account.functions-C27XiQi2.js
function cleanImage(value) {
	if (value == null || value === "") return null;
	if (typeof value !== "string") throw new Error("That picture isn't usable.");
	const image = value.trim();
	const gif = image.startsWith("data:image/gif");
	if (gif ? image.length > 16e5 : image.length > 9e5) throw new Error(gif ? "That gif is too large. Try one under about 1 MB." : "That picture is too large.");
	if (!(image.startsWith("https://") || image.startsWith("data:image/jpeg") || image.startsWith("data:image/png") || image.startsWith("data:image/webp") || gif)) throw new Error("Use a photo or a gif, or leave the picture blank.");
	return image;
}
var bootstrapHouse_createServerFn_handler = createServerRpc({
	id: "6445f54e728b083440066c3aae5f31ad4dcd8dbe731328dfb18c1c4ee49f6a38",
	name: "bootstrapHouse",
	filename: "src/lib/account.functions.ts"
}, (opts) => bootstrapHouse.__executeServer(opts));
var bootstrapHouse = createServerFn({ method: "POST" }).handler(bootstrapHouse_createServerFn_handler, async () => {
	const { ensureHouseAdmin } = await import("./admin-seed.server-xZ_v-8yk.mjs");
	const { releaseSessionImages } = await import("./account.server-DBymkdiC.mjs");
	await ensureHouseAdmin();
	try {
		await releaseSessionImages();
	} catch (error) {
		console.error("[account] avatar repair skipped", error);
	}
	return { ok: true };
});
var getAccount_createServerFn_handler = createServerRpc({
	id: "42d3d3d7c5da8c3606b6f6bb01d5a2468982684501464f1133a9e48c3c43c27c",
	name: "getAccount",
	filename: "src/lib/account.functions.ts"
}, (opts) => getAccount.__executeServer(opts));
var getAccount = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAccount_createServerFn_handler, async ({ context }) => {
	const { readAccount } = await import("./account.server-DBymkdiC.mjs");
	return readAccount(context.userId);
});
var saveProfile_createServerFn_handler = createServerRpc({
	id: "cbb4d647df30a87cb43d21f1feb6e31cc5a8860d1dc2d9cf5cd1dcb2a4b87ab8",
	name: "saveProfile",
	filename: "src/lib/account.functions.ts"
}, (opts) => saveProfile.__executeServer(opts));
var saveProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const name = String(input?.name ?? "").trim();
	if (name.length < 1 || name.length > 80) throw new Error("Name needs 1 to 80 characters.");
	return {
		name,
		bio: String(input?.bio ?? "").trim().slice(0, 280),
		image: cleanImage(input?.image)
	};
}).handler(saveProfile_createServerFn_handler, async ({ context, data }) => {
	const { writeProfile } = await import("./account.server-DBymkdiC.mjs");
	await writeProfile(context.userId, data);
	return { ok: true };
});
var listUsers_createServerFn_handler = createServerRpc({
	id: "dad9004722f130a840ee8adcb52a5f790c3eb7e4c20db5172a250489cf0a2ee1",
	name: "listUsers",
	filename: "src/lib/account.functions.ts"
}, (opts) => listUsers.__executeServer(opts));
var listUsers = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listUsers_createServerFn_handler, async ({ context }) => {
	const { readUsers } = await import("./account.server-DBymkdiC.mjs");
	return readUsers(context.userId);
});
var setUserRole_createServerFn_handler = createServerRpc({
	id: "accd9bc99f7a001c0541701a8b1976b957a2e857084ece0f6dcb9d4b4b4404a5",
	name: "setUserRole",
	filename: "src/lib/account.functions.ts"
}, (opts) => setUserRole.__executeServer(opts));
var setUserRole = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const id = String(input?.id ?? "");
	const role = input?.role === "admin" ? "admin" : input?.role === "member" ? "member" : "";
	if (!id || !role) throw new Error("Pick a person and a role.");
	return {
		id,
		role
	};
}).handler(setUserRole_createServerFn_handler, async ({ context, data }) => {
	const { writeUserRole } = await import("./account.server-DBymkdiC.mjs");
	await writeUserRole(context.userId, data.id, data.role);
	return { ok: true };
});
var removeUser_createServerFn_handler = createServerRpc({
	id: "0570ab8aa2f0d2a49b529be721b6031c5e427693355f7cb511a684c29fb5f0a2",
	name: "removeUser",
	filename: "src/lib/account.functions.ts"
}, (opts) => removeUser.__executeServer(opts));
var removeUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const id = String(input?.id ?? "");
	if (!id) throw new Error("Pick a person.");
	return { id };
}).handler(removeUser_createServerFn_handler, async ({ context, data }) => {
	const { deleteUser } = await import("./account.server-DBymkdiC.mjs");
	await deleteUser(context.userId, data.id);
	return { ok: true };
});
var askPasswordReset_createServerFn_handler = createServerRpc({
	id: "edcc5c67e32dd80b5a672827960f76f34ee1f3ab2a02e52318586c0e921d5480",
	name: "askPasswordReset",
	filename: "src/lib/account.functions.ts"
}, (opts) => askPasswordReset.__executeServer(opts));
var askPasswordReset = createServerFn({ method: "POST" }).validator((input) => {
	const email = String(input?.email ?? "").trim().toLowerCase();
	if (!email.includes("@") || email.length > 180) throw new Error("Enter the account email.");
	return { email };
}).handler(askPasswordReset_createServerFn_handler, async ({ data }) => {
	const { requestPasswordReset } = await import("./account.server-DBymkdiC.mjs");
	return requestPasswordReset(data.email);
});
export { askPasswordReset_createServerFn_handler, bootstrapHouse_createServerFn_handler, getAccount_createServerFn_handler, listUsers_createServerFn_handler, removeUser_createServerFn_handler, saveProfile_createServerFn_handler, setUserRole_createServerFn_handler };
