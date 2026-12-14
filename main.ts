// Alarm Clock Excuse — one funny line in the alarm clock's own voice.
// Writes the line to /output/entry.txt (override with OUTPUT_PATH for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I didn't oversleep, I resigned at 6:59 a.m. — after 214 snoozes, two throws across the room, and one wall dent, I'm filing workers' comp and letting your 7 a.m. meeting build character.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry length ${chars} outside 1-200 gate`);
  }
  if (/[\r\n]/.test(text) || !text.trim()) {
    throw new Error("entry must be one non-blank line");
  }
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
assertGate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(`${LINE.length} chars -> ${out}`);
