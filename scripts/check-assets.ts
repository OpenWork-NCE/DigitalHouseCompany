import { existsSync } from "node:fs";
import { join } from "node:path";
import { assets, workCovers } from "../src/lib/brand/assets.ts";

const publicDir = join(import.meta.dirname, "..", "public");

function collect(value: unknown, into: Set<string>) {
  if (typeof value === "string") {
    if (value.startsWith("/")) into.add(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const entry of value) collect(entry, into);
    return;
  }
  if (value && typeof value === "object") {
    for (const entry of Object.values(value)) collect(entry, into);
  }
}

const paths = new Set<string>();
collect(assets, paths);

const missing = [...paths].filter((path) => !existsSync(join(publicDir, path)));

if (missing.length > 0) {
  console.error(`Missing ${missing.length} brand asset(s) in public/:`);
  for (const path of missing) console.error(`  ${path}`);
  process.exit(1);
}

// Case study covers: a copy is never wider than its original.
const upscaled = Object.entries(workCovers).flatMap(([slug, cover]) =>
  cover.sizes
    .filter((size) => size.width > cover.original.width)
    .map((size) => `${slug}: ${size.src}`),
);
if (upscaled.length > 0) {
  console.error("Work covers wider than their original:");
  for (const entry of upscaled) console.error(`  ${entry}`);
  process.exit(1);
}

console.log(`Brand assets: ${paths.size} paths verified.`);
