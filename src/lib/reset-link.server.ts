import { getSql } from "@/lib/db";

const HOUR = 60 * 60 * 1000;

export async function rememberResetLink(email: string, url: string, token: string) {
  const sql = await getSql();
  const key = email.trim().toLowerCase();
  await sql`
    insert into reset_link (email, url, token, created_at)
    values (${key}, ${url}, ${token}, ${Date.now()})
    on conflict (email) do update
      set url = excluded.url, token = excluded.token, created_at = excluded.created_at
  `;
}

export async function readResetLink(email: string): Promise<{ url: string; token: string } | null> {
  const sql = await getSql();
  const rows = await sql<{ url: string; token: string; created_at: number }>`
    select url, token, created_at from reset_link where email = ${email.trim().toLowerCase()}
  `;
  const row = rows[0];
  if (!row) return null;
  const created = typeof row.created_at === "number" ? row.created_at : Number(row.created_at);
  if (!Number.isFinite(created) || Date.now() - created > HOUR) return null;
  return { url: row.url, token: row.token };
}
