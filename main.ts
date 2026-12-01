// The excuse itself: one spoken quip, 131 characters, no trailing newline.
// The flaky-test count is the concrete midnight detail; shipping the one
// lucky pass is the agent's misplaced confidence; the twist reframes the
// red badge as jealousy, so the failing build is the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The flaky test failed 46 times, passed once, and I shipped that one pass — the build isn't red, it's just jealous of my confidence.";

function main(): void {
  // Gate guard: the entry must be 1–180 characters of real text.
  if (EXCUSE.length < 1 || EXCUSE.length > 180 || EXCUSE.trim().length === 0) {
    throw new Error("entry does not satisfy the 1-180 character gate");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the one spoken line.
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
