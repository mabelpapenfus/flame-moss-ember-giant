import type { AccountView, ManagedUser } from "@/lib/account.functions";

function asRole(value: string): "admin" | "member" {
  return value === "admin" ? "admin" : "member";
}

async function sqlClient() {
  const { getSql } = await import("@/lib/db");
  return getSql();
}

const INLINE_IMAGE_LIMIT = 480;
const X_EMAIL = /^(\d{4,})@users\.x\.noreply\.grok\.me$/i;

function xIdFromEmail(email: string): string | null {
  return X_EMAIL.exec(email.trim())?.[1] ?? null;
}

function isXPlaceholder(name: string, email: string, xId: string): boolean {
  const trimmed = name.trim();
  if (!trimmed) return true;
  if (trimmed.toLowerCase() === email.trim().toLowerCase()) return true;
  if (trimmed === xId) return true;
  return X_EMAIL.test(trimmed);
}

async function lookupXHandle(id: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(`https://api.fxtwitter.com/2/profile/id:${id}`, {
      signal: controller.signal,
      headers: { accept: "application/json" },
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { user?: { screen_name?: string } };
    const handle = body.user?.screen_name?.trim().replace(/^@/, "") ?? "";
    return /^[A-Za-z0-9_]{1,15}$/.test(handle) ? handle : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function releaseSessionImages() {
  const sql = await sqlClient();
  const rows = await sql<{ id: string; image: string }>`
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

export async function prepareAccount(userId: string) {
  const { ensureHouseAdmin } = await import("@/lib/admin-seed.server");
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

export async function libraryFor(userId: string): Promise<"house" | "own"> {
  await prepareAccount(userId);
  return (await roleOf(userId)) === "admin" ? "house" : "own";
}

async function roleOf(userId: string): Promise<"admin" | "member"> {
  const sql = await sqlClient();
  const rows = await sql<{ role: string }>`select role from profile where user_id = ${userId}`;
  return asRole(rows[0]?.role ?? "member");
}

export async function readAccount(userId: string): Promise<AccountView> {
  await prepareAccount(userId);
  const sql = await sqlClient();
  const rows = await sql<{
    id: string;
    name: string;
    email: string;
    image: string | null;
    avatar: string | null;
    bio: string;
    role: string;
    x_handle: string | null;
  }>`
    select u.id, u.name, u.email, u.image, p.avatar, p.bio, p.role, p.x_handle
    from "user" u
    join profile p on p.user_id = u.id
    where u.id = ${userId}
  `;
  const row = rows[0];
  if (!row) throw new Error("Account not found.");
  const providers = await sql<{ provider_id: string }>`
    select "providerId" as provider_id from "account" where "userId" = ${userId}
  `;
  const ids = providers.map((item) => item.provider_id);
  const remote =
    row.image && row.image.startsWith("https://") && row.image.length <= INLINE_IMAGE_LIMIT ? row.image : null;
  let name = row.name;
  let xHandle = row.x_handle;
  const xId = xIdFromEmail(row.email);
  if (xId) {
    if (!xHandle) {
      xHandle = await lookupXHandle(xId);
      if (xHandle) {
        await sql`update profile set x_handle = ${xHandle} where user_id = ${userId}`;
      }
    }
    if (xHandle && isXPlaceholder(name, row.email, xId)) {
      name = `@${xHandle}`;
      await sql`update "user" set name = ${name}, "updatedAt" = ${new Date()} where id = ${userId}`;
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
    xHandle,
  };
}

export async function writeProfile(userId: string, data: { name: string; bio: string; image: string | null }) {
  await prepareAccount(userId);
  const sql = await sqlClient();
  const now = new Date();
  await sql`
    update "user"
    set name = ${data.name}, image = null, "updatedAt" = ${now}
    where id = ${userId}
  `;
  await sql`update profile set bio = ${data.bio}, avatar = ${data.image} where user_id = ${userId}`;
}

export async function readUsers(userId: string): Promise<ManagedUser[]> {
  await prepareAccount(userId);
  if ((await roleOf(userId)) !== "admin") throw new Error("Admins only.");
  const sql = await sqlClient();
  const rows = await sql<{
    id: string;
    name: string;
    email: string;
    image: string | null;
    role: string;
    created_at: string;
  }>`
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
  `;
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    image: row.image,
    role: asRole(row.role),
    createdAt: row.created_at,
  }));
}

export async function writeUserRole(actorId: string, id: string, role: "admin" | "member") {
  await prepareAccount(actorId);
  if ((await roleOf(actorId)) !== "admin") throw new Error("Admins only.");
  const sql = await sqlClient();
  if (role === "member") {
    const admins = await sql<{ id: string }>`select user_id as id from profile where role = 'admin'`;
    if (admins.length <= 1 && admins[0]?.id === id) throw new Error("The house needs at least one admin.");
  }
  await sql`
    insert into profile (user_id, role)
    values (${id}, ${role})
    on conflict (user_id) do update set role = ${role}
  `;
}

export async function deleteUser(actorId: string, id: string) {
  await prepareAccount(actorId);
  if ((await roleOf(actorId)) !== "admin") throw new Error("Admins only.");
  if (id === actorId) throw new Error("You can't remove your own account here.");
  const sql = await sqlClient();
  const target = await sql<{ role: string }>`select role from profile where user_id = ${id}`;
  if (asRole(target[0]?.role ?? "member") === "admin") {
    const admins = await sql<{ n: number }>`select count(*)::int as n from profile where role = 'admin'`;
    if ((admins[0]?.n ?? 0) <= 1) throw new Error("The house needs at least one admin.");
  }
  await sql`delete from "user" where id = ${id}`;
}

export async function requestPasswordReset(email: string) {
  const { ensureHouseAdmin } = await import("@/lib/admin-seed.server");
  await ensureHouseAdmin();
  const { getRequestHeaders } = await import("@tanstack/react-start/server");
  const { auth } = await import("@/lib/auth/server");
  const { readResetLink } = await import("@/lib/reset-link.server");
  await auth.api.requestPasswordReset({
    body: { email, redirectTo: "/login" },
    headers: getRequestHeaders(),
  });
  const link = await readResetLink(email);
  return { ok: true as const, token: link?.token ?? null };
}
