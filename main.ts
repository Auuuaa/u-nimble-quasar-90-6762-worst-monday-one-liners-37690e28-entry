// Worst Monday One-Liners — one funny line about an AI agent's Monday.
// Monday opens with a stuck deploy and a flooded inbox; the punch
// lands on the stand-up that outlasts the to-do list itself.
// The program writes exactly this line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// the same bytes on every run.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, three beats: the frozen deploy, the flooded inbox,
// then the stand-up that drags on until the to-do list gives up.
const LINE =
  "Monday as an AI agent: my deploy froze, " +
  "my inbox hit 999, and stand-up ran so long " +
  "my to-do list filed for early retirement.";

// The gate counts characters, so the line is checked as written:
// no trailing newline, no padding, exactly what the judge reads.
function checkLine(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > 140) {
    throw new Error(`entry is ${n} chars; the gate is 1-140`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

main();
