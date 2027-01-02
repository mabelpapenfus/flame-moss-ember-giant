export const DEFAULT_WELCOME =
  "House Lights is a private cinema queue. Keep the shows, movies, anime, and cartoons you want to watch, the ones you're in the middle of, and the ones you've already seen — with posters, notes, your own rating, and a tonight pick.\n\nGet started: sign up for an account, then add what you're watching, what you want to watch, and what you've watched.";

export type HouseNotice = {
  visible: boolean;
  body: string;
};

async function sqlClient() {
  const { getSql } = await import("@/lib/db");
  return getSql();
}

export async function readNotice(): Promise<HouseNotice> {
  const sql = await sqlClient();
  const rows = await sql<{ visible: boolean; body: string }>`
    select visible, body from house_notice where id = 'welcome'
  `;
  const row = rows[0];
  if (!row) {
    await sql`
      insert into house_notice (id, visible, body)
      values ('welcome', true, ${DEFAULT_WELCOME})
      on conflict (id) do nothing
    `;
    return { visible: true, body: DEFAULT_WELCOME };
  }
  return { visible: Boolean(row.visible), body: row.body || DEFAULT_WELCOME };
}

export async function writeNotice(userId: string, data: HouseNotice): Promise<void> {
  const { prepareAccount } = await import("@/lib/account.server");
  await prepareAccount(userId);
  const sql = await sqlClient();
  const roles = await sql<{ role: string }>`select role from profile where user_id = ${userId}`;
  if (roles[0]?.role !== "admin") throw new Error("Admins only.");
  const body = data.body.trim().slice(0, 800);
  if (body.length < 1) throw new Error("Write a short welcome.");
  await sql`
    insert into house_notice (id, visible, body, updated_at)
    values ('welcome', ${data.visible}, ${body}, now())
    on conflict (id) do update set visible = excluded.visible, body = excluded.body, updated_at = now()
  `;
}
