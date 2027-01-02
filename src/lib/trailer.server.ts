const HIT_TTL_MS = 1000 * 60 * 60 * 24 * 30;
const MISS_TTL_MS = 1000 * 60 * 60 * 12;

function titleKey(name: string, year: string): string {
  return `${name.trim().toLowerCase()}|${year.trim().toLowerCase()}`.slice(0, 180);
}

async function lookupYouTube(query: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch("https://www.youtube.com/youtubei/v1/search?prettyPrint=false", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "content-type": "application/json",
        "user-agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        context: { client: { clientName: "WEB", clientVersion: "2.20241201.00.00", hl: "en" } },
        query,
      }),
    });
    if (!response.ok) return null;
    const text = await response.text();
    const match = text.match(/"videoId":"([A-Za-z0-9_-]{11})"/);
    return match?.[1] ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function readTrailer(name: string, year: string): Promise<string | null> {
  const key = titleKey(name, year);
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  const now = Date.now();
  const cached = await sql<{ video_id: string | null; checked_at: string | number }>`
    select video_id, checked_at from trailer_cache where title_key = ${key}
  `;
  const row = cached[0];
  if (row) {
    const checked = Number(row.checked_at);
    const fresh = now - checked < (row.video_id ? HIT_TTL_MS : MISS_TTL_MS);
    if (fresh) return row.video_id;
  }
  const query = `${name.trim()} ${year.trim()} official trailer`.replace(/\s+/g, " ").slice(0, 140);
  const videoId = await lookupYouTube(query);
  await sql`
    insert into trailer_cache (title_key, video_id, checked_at)
    values (${key}, ${videoId}, ${now})
    on conflict (title_key) do update set video_id = excluded.video_id, checked_at = excluded.checked_at
  `;
  return videoId;
}
