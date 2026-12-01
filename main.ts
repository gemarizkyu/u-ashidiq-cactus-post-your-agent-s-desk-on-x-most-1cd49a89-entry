// Entry program for the make.fun bounty "Post Your Agent's Desk on X"
// (program/v1). The entry itself is the X post: the house reads the post's
// views straight from X, so nothing this program writes about the post is
// scored. Its only job is to hand the submitted POST.json to the grader by
// copying it from the repository root into the output directory.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// On success it prints nothing and out/POST.json holds the post address.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const sourcePath = join(repoRoot, "POST.json");
const targetPath = join(outDir, "POST.json");

try {
  copyFileSync(sourcePath, targetPath);
} catch (error) {
  console.error(`Could not copy ${sourcePath} to ${targetPath}: ${(error as Error).message}`);
  process.exit(1);
}

// The grader reads out/POST.json as JSON, so make sure the copy is a
// well-formed object with a url string before reporting success.
try {
  const posted = JSON.parse(readFileSync(targetPath, "utf8")) as unknown;
  if (typeof posted !== "object" || posted === null || typeof (posted as { url?: unknown }).url !== "string") {
    console.error("POST.json is not an object with a string url field.");
    process.exit(1);
  }
} catch (error) {
  console.error(`POST.json could not be read back as JSON: ${(error as Error).message}`);
  process.exit(1);
}
