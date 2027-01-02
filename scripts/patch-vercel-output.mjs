import { readFile, writeFile } from "node:fs/promises";

// Header-only routes must continue, or /assets/* never reaches the filesystem
// handler and the published app loads a blank page.
const path = new URL("../.vercel/output/config.json", import.meta.url);
const config = JSON.parse(await readFile(path, "utf8"));
let changed = false;
for (const route of config.routes ?? []) {
  if (route.headers && !route.dest && !route.handle && route.continue !== true) {
    route.continue = true;
    changed = true;
  }
}
if (changed) await writeFile(path, `${JSON.stringify(config, null, 2)}\n`);
