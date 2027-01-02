import { r as hashPassword } from "../_libs/better-auth__utils.mjs";
import { randomUUID } from "node:crypto";
import { s as getRequestHeaders } from "./ssr.mjs";
import { i as getSql } from "./db-CM72LkPB.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin-seed.server-xZ_v-8yk.js
var ADMIN_EMAIL = "admin@houselights.app";
var ADMIN_PASSWORD = "Lights-Admin-48";
var ADMIN_NAME = "House Admin";
async function ensureHouseAdmin() {
	const sql = await getSql();
	if ((await sql`select id from "user" where lower(email) = ${"admin@houselights.app"}`).length === 0) {
		const { auth } = await import("./server-BFrBsQWi.mjs").then((n) => n.r);
		try {
			await auth.api.signUpEmail({
				body: {
					email: ADMIN_EMAIL,
					password: ADMIN_PASSWORD,
					name: ADMIN_NAME
				},
				headers: getRequestHeaders()
			});
		} catch {}
	}
	let userId = (await sql`select id from "user" where lower(email) = ${ADMIN_EMAIL}`)[0]?.id;
	if (!userId) {
		userId = randomUUID();
		const now = /* @__PURE__ */ new Date();
		const password = await hashPassword(ADMIN_PASSWORD);
		await sql`
      insert into "user" ("id", "name", "email", "emailVerified", "createdAt", "updatedAt")
      values (${userId}, ${ADMIN_NAME}, ${ADMIN_EMAIL}, true, ${now}, ${now})
      on conflict ("email") do nothing
    `;
		userId = (await sql`select id from "user" where lower(email) = ${ADMIN_EMAIL}`)[0]?.id;
		if (userId) await sql`
        insert into "account" ("id", "accountId", "providerId", "userId", "password", "createdAt", "updatedAt")
        select ${randomUUID()}, ${userId}, 'credential', ${userId}, ${password}, ${now}, ${now}
        where not exists (
          select 1 from "account" where "userId" = ${userId} and "providerId" = 'credential'
        )
      `;
	}
	await sql`
    insert into profile (user_id, bio, role)
    select id, 'Keeps the house.', 'admin' from "user" where lower(email) = ${ADMIN_EMAIL}
    on conflict (user_id) do update set role = 'admin'
  `;
}
export { ensureHouseAdmin };
