// Runs the production build the way the Docker image does. `next start` does
// not support `output: "standalone"`, and the standalone folder leaves out
// public/ and .next/static, so copy them in first.
import { cpSync, existsSync } from "node:fs";

const standalone = new URL("../.next/standalone/", import.meta.url);

if (!existsSync(new URL("server.js", standalone))) {
  console.error("No production build found. Run `npm run build` first.");
  process.exit(1);
}

for (const dir of ["public", ".next/static"]) {
  cpSync(new URL(`../${dir}`, import.meta.url), new URL(dir, standalone), {
    recursive: true,
    force: true,
  });
}

await import(new URL("server.js", standalone).href);
