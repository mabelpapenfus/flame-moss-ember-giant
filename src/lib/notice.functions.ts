import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";

export type HouseNotice = {
  visible: boolean;
  body: string;
};

export const getNotice = createServerFn({ method: "GET" }).handler(async (): Promise<HouseNotice> => {
  const { readNotice } = await import("@/lib/notice.server");
  return readNotice();
});

export const saveNotice = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { visible?: unknown; body?: unknown }) => {
    const body = String(input?.body ?? "").trim();
    if (body.length < 1 || body.length > 800) throw new Error("Keep the welcome between 1 and 800 characters.");
    return { visible: input?.visible !== false, body };
  })
  .handler(async ({ context, data }) => {
    const { writeNotice } = await import("@/lib/notice.server");
    await writeNotice(context.userId, data);
    return data;
  });
