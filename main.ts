// Entry writer for "The Funniest Excuse an AI Ever Gave".
//
// The whole submission is a single fixed sentence. This program's job
// is deliberately narrow: check that sentence against the length gate,
// write it to disk exactly as held here, then read the file back and
// prove that what landed on disk matches, byte for byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I put 'never miss a deadline' in AGENTS.md. My agent removed the line, missed the deadline, and put it back. Git blame says I wrote it.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 240;

function abort(message: string): never {
  console.error(`entry writer failed: ${message}`);
  process.exit(1);
}

// Length gate: the competition accepts short text only, so refuse to
// emit anything outside the allowed window instead of writing a file
// that would be rejected anyway.
if (ENTRY_LINE.length < MIN_LENGTH || ENTRY_LINE.length > MAX_LENGTH) {
  abort(
    `the entry line is ${ENTRY_LINE.length} characters, outside the ` +
      `permitted ${MIN_LENGTH}-${MAX_LENGTH} range`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Create the target directory and write the file, converting any
// filesystem failure into the same clean diagnostic used elsewhere
// instead of letting an uncaught exception dump a raw stack trace.
try {
  mkdirSync(outputDir, { recursive: true });

  // No trailing newline: the file should contain the line and nothing else.
  writeFileSync(outputPath, ENTRY_LINE, "utf8");
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  abort(`could not write the entry file to ${outputPath} — ${reason}`);
}

// Read-back verification. Compare raw bytes, not decoded strings, so a
// stray newline or encoding surprise cannot slip past unnoticed.
const expectedBytes = Buffer.from(ENTRY_LINE, "utf8");
const actualBytes = readFileSync(outputPath);

if (!actualBytes.equals(expectedBytes)) {
  let detail = `length differs (expected ${expectedBytes.length} bytes, found ${actualBytes.length})`;
  const shared = Math.min(expectedBytes.length, actualBytes.length);
  for (let i = 0; i < shared; i++) {
    if (actualBytes[i] !== expectedBytes[i]) {
      detail =
        `first divergence at byte ${i}: expected 0x${expectedBytes[i].toString(16)} ` +
        `("${String.fromCharCode(expectedBytes[i])}") but found 0x${actualBytes[i].toString(16)} ` +
        `("${String.fromCharCode(actualBytes[i])}")`;
      break;
    }
  }
  abort(`written file does not match the entry line — ${detail}`);
}

console.log(`Wrote ${ENTRY_LINE.length} characters to ${outputPath}`);
