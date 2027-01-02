import { createServerFn } from "@tanstack/react-start";

export const findTrailer = createServerFn({ method: "POST" })
  .validator((input: { name?: unknown; year?: unknown }) => {
    const name = String(input?.name ?? "").trim().slice(0, 120);
    const year = String(input?.year ?? "").trim().slice(0, 24);
    if (name.length < 1) throw new Error("Name a title.");
    return { name, year };
  })
  .handler(async ({ data }) => {
    const { readTrailer } = await import("@/lib/trailer.server");
    const videoId = await readTrailer(data.name, data.year);
    return { videoId };
  });
