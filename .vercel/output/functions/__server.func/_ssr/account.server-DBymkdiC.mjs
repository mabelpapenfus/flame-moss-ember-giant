// node_modules/.nitro/vite/services/ssr/assets/account.server-DBymkdiC.js
function asRole(value) {
	return value === "admin" ? "admin" : "member";
}
async function sqlClient() {
	const { getSql } = await import("./db-CM72LkPB.mjs").then((n) => n.t).then((n) => n.t);
	return getSql();
}
var INLINE_IMAGE_LIMIT = 480;
var X_EMAIL = /^(\d{4,})@users\.x\.noreply\.grok\.me$/i;
function xIdFromEmail(email) {
	return X_EMAIL.exec(email.trim())?.[1] ?? null;
}
function isXPlaceholder(name, email, xId) {
	const trimmed = name.trim();
	if (!trimmed) return true;
	if (trimmed.toLowerCase() === email.trim().toLowerCase()) return true;
	if (trimmed === xId) return true;
	return X_EMAIL.test(trimmed);
}
async function lookupXHandle(id) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 4e3);
	try {
		const response = await fetch(`https://api.fxtwitter.com/2/profile/id:${id}`, {
			signal: controller.signal,
			headers: { accept: "application/json" }
		});
		if (!response.ok) return null;
		const handle = (await response.json()).user?.screen_name?.trim().replace(/^@/, "") ?? "";
		return /^[A-Za-z0-9_]{1,15}$/.test(handle) ? handle : null;
	} catch {
		return null;
	} finally {
		clearTimeout(timer);
	}
}
async function releaseSessionImages() {
	const sql = await sqlClient();
	const rows = await sql`
    select id, image from "user"
    where image is not null and (image like 'data:%' or length(image) > ${INLINE_IMAGE_LIMIT})
  `;
	for (const row of rows) {
		await sql`
      insert into profile (user_id, avatar)
      values (${row.id}, ${row.image})
      on conflict (user_id) do update set avatar = coalesce(profile.avatar, excluded.avatar)
    `;
		await sql`update "user" set image = null where id = ${row.id}`;
	}
}
async function prepareAccount(userId) {
	const { ensureHouseAdmin } = await import("./admin-seed.server-xZ_v-8yk.mjs");
	const sql = await sqlClient();
	await ensureHouseAdmin();
	await sql`
    insert into profile (user_id, role)
    values (${userId}, 'member')
    on conflict (user_id) do nothing
  `;
	await sql`
    update profile set role = 'admin'
    where user_id = ${userId}
      and exists (
        select 1 from "account" where "userId" = ${userId} and "providerId" = 'grok-gate'
      )
  `;
	try {
		await releaseSessionImages();
	} catch (error) {
		console.error("[account] avatar repair skipped", error);
	}
}
async function libraryFor(userId) {
	await prepareAccount(userId);
	return await roleOf(userId) === "admin" ? "house" : "own";
}
async function roleOf(userId) {
	return asRole((await (await sqlClient())`select role from profile where user_id = ${userId}`)[0]?.role ?? "member");
}
async function readAccount(userId) {
	await prepareAccount(userId);
	const sql = await sqlClient();
	const row = (await sql`
    select u.id, u.name, u.email, u.image, p.avatar, p.bio, p.role, p.x_handle
    from "user" u
    join profile p on p.user_id = u.id
    where u.id = ${userId}
  `)[0];
	if (!row) throw new Error("Account not found.");
	const ids = (await sql`
    select "providerId" as provider_id from "account" where "userId" = ${userId}
  `).map((item) => item.provider_id);
	const remote = row.image && row.image.startsWith("https://") && row.image.length <= INLINE_IMAGE_LIMIT ? row.image : null;
	let name = row.name;
	let xHandle = row.x_handle;
	const xId = xIdFromEmail(row.email);
	if (xId) {
		if (!xHandle) {
			xHandle = await lookupXHandle(xId);
			if (xHandle) await sql`update profile set x_handle = ${xHandle} where user_id = ${userId}`;
		}
		if (xHandle && isXPlaceholder(name, row.email, xId)) {
			name = `@${xHandle}`;
			await sql`update "user" set name = ${name}, "updatedAt" = ${/* @__PURE__ */ new Date()} where id = ${userId}`;
		}
	}
	return {
		id: row.id,
		name,
		email: row.email,
		image: row.avatar || remote,
		bio: row.bio,
		role: asRole(row.role),
		hasPassword: ids.includes("credential"),
		gate: ids.includes("grok-gate"),
		xHandle
	};
}
async function writeProfile(userId, data) {
	await prepareAccount(userId);
	const sql = await sqlClient();
	const now = /* @__PURE__ */ new Date();
	await sql`
    update "user"
    set name = ${data.name}, image = null, "updatedAt" = ${now}
    where id = ${userId}
  `;
	await sql`update profile set bio = ${data.bio}, avatar = ${data.image} where user_id = ${userId}`;
}
async function readUsers(userId) {
	await prepareAccount(userId);
	if (await roleOf(userId) !== "admin") throw new Error("Admins only.");
	return (await (await sqlClient())`
    select u.id, u.name, u.email,
      case
        when p.avatar is not null then p.avatar
        when u.image like 'https://%' and length(u.image) <= 480 then u.image
        else null
      end as image,
      coalesce(p.role, 'member') as role,
      u."createdAt"::text as created_at
    from "user" u
    left join profile p on p.user_id = u.id
    order by u."createdAt" asc
  `).map((row) => ({
		id: row.id,
		name: row.name,
		email: row.email,
		image: row.image,
		role: asRole(row.role),
		createdAt: row.created_at
	}));
}
async function writeUserRole(actorId, id, role) {
	await prepareAccount(actorId);
	if (await roleOf(actorId) !== "admin") throw new Error("Admins only.");
	const sql = await sqlClient();
	if (role === "member") {
		const admins = await sql`select user_id as id from profile where role = 'admin'`;
		if (admins.length <= 1 && admins[0]?.id === id) throw new Error("The house needs at least one admin.");
	}
	await sql`
    insert into profile (user_id, role)
    values (${id}, ${role})
    on conflict (user_id) do update set role = ${role}
  `;
}
async function deleteUser(actorId, id) {
	await prepareAccount(actorId);
	if (await roleOf(actorId) !== "admin") throw new Error("Admins only.");
	if (id === actorId) throw new Error("You can't remove your own account here.");
	const sql = await sqlClient();
	if (asRole((await sql`select role from profile where user_id = ${id}`)[0]?.role ?? "member") === "admin") {
		if (((await sql`select count(*)::int as n from profile where role = 'admin'`)[0]?.n ?? 0) <= 1) throw new Error("The house needs at least one admin.");
	}
	await sql`delete from "user" where id = ${id}`;
}
async function requestPasswordReset(email) {
	const { ensureHouseAdmin } = await import("./admin-seed.server-xZ_v-8yk.mjs");
	await ensureHouseAdmin();
	const { getRequestHeaders } = await import("./ssr.mjs").then((n) => n.c).then((n) => n.t);
	const { auth } = await import("./server-BFrBsQWi.mjs").then((n) => n.r);
	const { readResetLink } = await import("./reset-link.server-Z1B6qR98.mjs").then((n) => n.n).then((n) => n.n);
	await auth.api.requestPasswordReset({
		body: {
			email,
			redirectTo: "/login"
		},
		headers: getRequestHeaders()
	});
	return {
		ok: true,
		token: (await readResetLink(email))?.token ?? null
	};
}
export { deleteUser, libraryFor, prepareAccount, readAccount, readUsers, releaseSessionImages, requestPasswordReset, writeProfile, writeUserRole };
