// Entry for "One Sentence, One Unpopular Truth" (make.fun).
// Writes exactly one sentence to <OUTPUT_DIR>/entry.txt.
// Deterministic: the same line every run, no network, no randomness.
//
// The line: your inbox is not a list of your priorities. Every unread
// message is someone else deciding what you should think about next,
// and they do it for free. One sentence, one period, no padding.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your inbox is not urgent; it is other people renting space in your head for free.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
