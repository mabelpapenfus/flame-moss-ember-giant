// node_modules/.nitro/vite/services/ssr/assets/notice.server-DeQ0DhL4.js
var DEFAULT_WELCOME = "House Lights is a private cinema queue. Keep the shows, movies, anime, and cartoons you want to watch, the ones you're in the middle of, and the ones you've already seen — with posters, notes, your own rating, and a tonight pick.\n\nGet started: sign up for an account, then add what you're watching, what you want to watch, and what you've watched.";
async function sqlClient() {
	const { getSql } = await import("./db-CM72LkPB.mjs").then((n) => n.t).then((n) => n.t);
	return getSql();
}
async function readNotice() {
	const sql = await sqlClient();
	const row = (await sql`
    select visible, body from house_notice where id = 'welcome'
  `)[0];
	if (!row) {
		await sql`
      insert into house_notice (id, visible, body)
      values ('welcome', true, ${DEFAULT_WELCOME})
      on conflict (id) do nothing
    `;
		return {
			visible: true,
			body: DEFAULT_WELCOME
		};
	}
	return {
		visible: Boolean(row.visible),
		body: row.body || "House Lights is a private cinema queue. Keep the shows, movies, anime, and cartoons you want to watch, the ones you're in the middle of, and the ones you've already seen — with posters, notes, your own rating, and a tonight pick.\n\nGet started: sign up for an account, then add what you're watching, what you want to watch, and what you've watched."
	};
}
async function writeNotice(userId, data) {
	const { prepareAccount } = await import("./account.server-DBymkdiC.mjs");
	await prepareAccount(userId);
	const sql = await sqlClient();
	if ((await sql`select role from profile where user_id = ${userId}`)[0]?.role !== "admin") throw new Error("Admins only.");
	const body = data.body.trim().slice(0, 800);
	if (body.length < 1) throw new Error("Write a short welcome.");
	await sql`
    insert into house_notice (id, visible, body, updated_at)
    values ('welcome', ${data.visible}, ${body}, now())
    on conflict (id) do update set visible = excluded.visible, body = excluded.body, updated_at = now()
  `;
}
export { readNotice, writeNotice };
