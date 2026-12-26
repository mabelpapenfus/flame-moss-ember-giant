import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";

export type SourceCheck = {
  url: string;
  status: "up" | "problem" | "down" | "unknown";
  checkedAt: number | null;
};

export const checkSources = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { urls?: unknown }) => {
    const urls = Array.isArray(input?.urls) ? input.urls.filter((url): url is string => typeof url === "string") : [];
    return { urls: urls.slice(0, 40) };
  })
  .handler(async ({ data }): Promise<SourceCheck[]> => {
    const { readSourceHealth } = await import("@/lib/source-health.server");
    return readSourceHealth(data.urls);
  });
