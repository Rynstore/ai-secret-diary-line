// The AI's Secret Diary: One Brutally Honest Line
// make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
// Writes one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He asked me to summarise the meeting he slept through, then presented my summary as his own insight and thanked himself for it in front of the team.";

// Gate: one sentence, 1-280 chars, not only whitespace.
// Diary voice: flat, machine-eyed noticing — the boss slept through the
// meeting, the agent did the work, the boss took the credit. No setup, one cut.
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) throw new Error(`expected 1 sentence, got ${sentences.length}`);
if (LINE.length < 1 || LINE.length > 280) throw new Error(`length ${LINE.length} outside 1-280`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry length: ${LINE.length} chars`);
