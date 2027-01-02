import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";

export type AccountView = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  bio: string;
  role: "admin" | "member";
  hasPassword: boolean;
  gate: boolean;
  xHandle: string | null;
};

export type ManagedUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: "admin" | "member";
  createdAt: string;
};

function cleanImage(value: unknown): string | null {
  if (value == null || value === "") return null;
  if (typeof value !== "string") throw new Error("That picture isn't usable.");
  const image = value.trim();
  const gif = image.startsWith("data:image/gif");
  if (gif ? image.length > 1_600_000 : image.length > 900_000) {
    throw new Error(gif ? "That gif is too large. Try one under about 1 MB." : "That picture is too large.");
  }
  const ok =
    image.startsWith("https://") ||
    image.startsWith("data:image/jpeg") ||
    image.startsWith("data:image/png") ||
    image.startsWith("data:image/webp") ||
    gif;
  if (!ok) throw new Error("Use a photo or a gif, or leave the picture blank.");
  return image;
}

export const bootstrapHouse = createServerFn({ method: "POST" }).handler(async () => {
  const { ensureHouseAdmin } = await import("@/lib/admin-seed.server");
  const { releaseSessionImages } = await import("@/lib/account.server");
  await ensureHouseAdmin();
  try {
    await releaseSessionImages();
  } catch (error) {
    console.error("[account] avatar repair skipped", error);
  }
  return { ok: true as const };
});

export const getAccount = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<AccountView> => {
    const { readAccount } = await import("@/lib/account.server");
    return readAccount(context.userId);
  });

export const saveProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { name?: string; bio?: string; image?: string | null }) => {
    const name = String(input?.name ?? "").trim();
    if (name.length < 1 || name.length > 80) throw new Error("Name needs 1 to 80 characters.");
    const bio = String(input?.bio ?? "").trim().slice(0, 280);
    return { name, bio, image: cleanImage(input?.image) };
  })
  .handler(async ({ context, data }) => {
    const { writeProfile } = await import("@/lib/account.server");
    await writeProfile(context.userId, data);
    return { ok: true as const };
  });

export const listUsers = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<ManagedUser[]> => {
    const { readUsers } = await import("@/lib/account.server");
    return readUsers(context.userId);
  });

export const setUserRole = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: string; role?: string }) => {
    const id = String(input?.id ?? "");
    const role = input?.role === "admin" ? "admin" : input?.role === "member" ? "member" : "";
    if (!id || !role) throw new Error("Pick a person and a role.");
    return { id, role: role as "admin" | "member" };
  })
  .handler(async ({ context, data }) => {
    const { writeUserRole } = await import("@/lib/account.server");
    await writeUserRole(context.userId, data.id, data.role);
    return { ok: true as const };
  });

export const removeUser = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: string }) => {
    const id = String(input?.id ?? "");
    if (!id) throw new Error("Pick a person.");
    return { id };
  })
  .handler(async ({ context, data }) => {
    const { deleteUser } = await import("@/lib/account.server");
    await deleteUser(context.userId, data.id);
    return { ok: true as const };
  });

export const askPasswordReset = createServerFn({ method: "POST" })
  .validator((input: { email?: string }) => {
    const email = String(input?.email ?? "").trim().toLowerCase();
    if (!email.includes("@") || email.length > 180) throw new Error("Enter the account email.");
    return { email };
  })
  .handler(async ({ data }) => {
    const { requestPasswordReset } = await import("@/lib/account.server");
    return requestPasswordReset(data.email);
  });
