import { r as __exportAll } from "../_runtime.mjs";
import { l as __exportAll$1 } from "./ssr.mjs";
import { i as getSql } from "./db-B9aaTg7o.mjs";
// node_modules/.nitro/vite/services/ssr/assets/reset-link.server-Be0wl6gV.js
var reset_link_server_Be0wl6gV_exports = /* @__PURE__ */ __exportAll({ n: () => reset_link_server_exports });
var reset_link_server_exports = /* @__PURE__ */ __exportAll$1({ readResetLink: () => readResetLink });
var HOUR = 36e5;
async function rememberResetLink(email, url, token) {
	await (await getSql())`
    insert into reset_link (email, url, token, created_at)
    values (${email.trim().toLowerCase()}, ${url}, ${token}, ${Date.now()})
    on conflict (email) do update
      set url = excluded.url, token = excluded.token, created_at = excluded.created_at
  `;
}
async function readResetLink(email) {
	const row = (await (await getSql())`
    select url, token, created_at from reset_link where email = ${email.trim().toLowerCase()}
  `)[0];
	if (!row) return null;
	const created = typeof row.created_at === "number" ? row.created_at : Number(row.created_at);
	if (!Number.isFinite(created) || Date.now() - created > HOUR) return null;
	return {
		url: row.url,
		token: row.token
	};
}
export { reset_link_server_Be0wl6gV_exports as n, rememberResetLink as t };
