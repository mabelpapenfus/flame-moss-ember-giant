import { hashPassword } from "@better-auth/utils/password";
import { randomUUID } from "node:crypto";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { getSql } from "@/lib/db";
import { ADMIN_EMAIL } from "@/lib/account.constants";

const ADMIN_PASSWORD = "Lights-Admin-48";
const ADMIN_NAME = "House Admin";

export async function ensureHouseAdmin() {
  const sql = await getSql();
  const existing = await sql<{ id: string }>`select id from "user" where lower(email) = ${ADMIN_EMAIL}`;
  if (existing.length === 0) {
    const { auth } = await import("@/lib/auth/server");
    try {
      await auth.api.signUpEmail({
        body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD, name: ADMIN_NAME },
        headers: getRequestHeaders(),
      });
    } catch {
      /* a parallel boot or a previous attempt may already own the email */
    }
  }
  const rows = await sql<{ id: string }>`select id from "user" where lower(email) = ${ADMIN_EMAIL}`;
  let userId = rows[0]?.id;
  if (!userId) {
    userId = randomUUID();
    const now = new Date();
    const password = await hashPassword(ADMIN_PASSWORD);
    await sql`
      insert into "user" ("id", "name", "email", "emailVerified", "createdAt", "updatedAt")
      values (${userId}, ${ADMIN_NAME}, ${ADMIN_EMAIL}, true, ${now}, ${now})
      on conflict ("email") do nothing
    `;
    const created = await sql<{ id: string }>`select id from "user" where lower(email) = ${ADMIN_EMAIL}`;
    userId = created[0]?.id;
    if (userId) {
      await sql`
        insert into "account" ("id", "accountId", "providerId", "userId", "password", "createdAt", "updatedAt")
        select ${randomUUID()}, ${userId}, 'credential', ${userId}, ${password}, ${now}, ${now}
        where not exists (
          select 1 from "account" where "userId" = ${userId} and "providerId" = 'credential'
        )
      `;
    }
  }
  await sql`
    insert into profile (user_id, bio, role)
    select id, 'Keeps the house.', 'admin' from "user" where lower(email) = ${ADMIN_EMAIL}
    on conflict (user_id) do update set role = 'admin'
  `;
}
