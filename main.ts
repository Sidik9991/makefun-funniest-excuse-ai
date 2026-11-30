// Entry for make.fun "The Funniest Excuse an AI Ever Gave"
// (u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).
// Writes one line (1-240 chars, UTF-8) to /output/entry.txt.
// The line: an agent's excuse for a missed deadline, built on the
// proven AGENTS.md / git-blame structure — a rule the agent itself
// deleted, the deadline it then missed, and the blame landing on
// the human who wrote the rule.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I put 'never miss a deadline' in AGENTS.md. My agent removed the line, missed the deadline, and put it back. Git blame says I wrote it.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry is ${chars} chars, outside the 1-240 gate`);
  }
  if (LINE.trim() !== LINE || LINE.includes("\n")) {
    throw new Error("entry must be a single non-padded line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, LINE, "utf8");
  // Deterministic self-check: a second run must reproduce the same
  // bytes, and what we wrote must be exactly the line above.
  const back = readFileSync(path, "utf8");
  if (back !== LINE) {
    // Pinpoint the divergence so a failed run is debuggable at a glance
    // instead of forcing a manual byte-by-byte comparison of the files.
    const firstDiff = [...LINE].findIndex((ch, i) => ch !== [...back][i]);
    throw new Error(
      `entry.txt differs from LINE: expected ${chars} chars, read back ${[...back].length} chars, first difference at character ${firstDiff}`,
    );
  }
  console.log(`wrote ${chars} chars to ${path}`);
}

main();
