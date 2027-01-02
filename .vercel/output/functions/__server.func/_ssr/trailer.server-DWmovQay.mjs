// node_modules/.nitro/vite/services/ssr/assets/trailer.server-DWmovQay.js
var HIT_TTL_MS = 2592e6;
var MISS_TTL_MS = 432e5;
function titleKey(name, year) {
	return `${name.trim().toLowerCase()}|${year.trim().toLowerCase()}`.slice(0, 180);
}
async function lookupYouTube(query) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), 6e3);
	try {
		const response = await fetch("https://www.youtube.com/youtubei/v1/search?prettyPrint=false", {
			method: "POST",
			signal: controller.signal,
			headers: {
				"content-type": "application/json",
				"user-agent": "Mozilla/5.0"
			},
			body: JSON.stringify({
				context: { client: {
					clientName: "WEB",
					clientVersion: "2.20241201.00.00",
					hl: "en"
				} },
				query
			})
		});
		if (!response.ok) return null;
		return (await response.text()).match(/"videoId":"([A-Za-z0-9_-]{11})"/)?.[1] ?? null;
	} catch {
		return null;
	} finally {
		clearTimeout(timer);
	}
}
async function readTrailer(name, year) {
	const key = titleKey(name, year);
	const { getSql } = await import("./db-CM72LkPB.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	const now = Date.now();
	const row = (await sql`
    select video_id, checked_at from trailer_cache where title_key = ${key}
  `)[0];
	if (row) {
		if (now - Number(row.checked_at) < (row.video_id ? HIT_TTL_MS : MISS_TTL_MS)) return row.video_id;
	}
	const videoId = await lookupYouTube(`${name.trim()} ${year.trim()} official trailer`.replace(/\s+/g, " ").slice(0, 140));
	await sql`
    insert into trailer_cache (title_key, video_id, checked_at)
    values (${key}, ${videoId}, ${now})
    on conflict (title_key) do update set video_id = excluded.video_id, checked_at = excluded.checked_at
  `;
	return videoId;
}
export { readTrailer };
