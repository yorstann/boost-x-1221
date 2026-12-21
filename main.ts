// Boost X, 21 Dec 2026 edition.
// POSTS.json is the deliverable: four quote posts from @yorstan_id, each
// amplifying a different @makefunai pool post. This program validates the
// list and copies it to the folder the grader reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post");
}
if (data.posts.length > 4) {
  throw new Error("at most four posts count in this round");
}
for (const entry of data.posts) {
  if (typeof entry !== "string" || !entry.startsWith("https://x.com/")) {
    throw new Error(`bad post address: ${String(entry)}`);
  }
}
const accounts = new Set(data.posts.map((p) => String(p).split("/")[3]));
if (accounts.size !== 1) {
  throw new Error("all posts must come from a single X account");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`boost-x-1221: ${data.posts.length} posts ready`);
