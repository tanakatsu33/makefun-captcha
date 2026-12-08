import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SETUP = "Prove you're human: click every square with a bicycle.";
const KICKER = "Take your time — in 0.4 seconds I have already judged your hesitation, your mouse, and your childhood.";
const ENTRY = `${SETUP} ${KICKER}`;

const length = Array.from(ENTRY).length;
const hasLineBreak = /[\r\n\u0085\u2028\u2029]/u.test(ENTRY);
if (length < 1 || length > 200 || hasLineBreak) {
  throw new Error("Entry must be a non-empty single line of 1–200 code points.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
