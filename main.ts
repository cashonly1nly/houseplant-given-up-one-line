// One Line From a Houseplant That Has Given Up
// make.fun program/v1 entry: writes one line to entry.txt.
//
// Candidate lines considered:
// 1. "You turn me toward the light every Sunday, then close the blinds on Monday and call it a routine."
// 2. "Please stop apologizing while you water me; we both know you will be on vacation again in August."
// 3. "You bought the new monstera a moss pole and a name; I have had the same cracked pot since the last apartment."
// 4. "Three years in this corner, and you still introduce me to guests as 'the one that's struggling,' as if I chose the corner."
//
// Revision notes (draft 1):
// - Generic thirst ("I am thirsty, please water me") was rejected: the judge
//   brief explicitly penalizes generic thirst complaints with no twist.
// - The new-plant grievance felt most specific and accusatory: a named,
//   misted replacement versus the old plant exiled to a corner.
// - Draft line below is still being tightened for deadpan resignation.
// Revision 2: appended a flat "It's fine." — the quiet surrender the brief
//   rewards ("quietly given up") lands in those two words, without winking
//   or stage directions. Kept the semicolon contrast: named/misted/window
//   for the fern versus corner/"the struggling one" for the speaker.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "The new fern got a name, a misting schedule, and the window; I got moved to the corner and introduced as 'the struggling one.' It's fine.";

function outputPath(): string {
  const fromArgv = process.argv[2];
  if (fromArgv) return fromArgv;
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return join(fromEnv, "entry.txt");
  return "/output/entry.txt";
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("line must not contain links");
  }
  // Revision 3: character count uses [...line].length so any future
  // non-BMP characters count as one character, matching the gate's
  // 1-160 character rule rather than UTF-16 code units.
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 160) {
    throw new Error(`line must be 1-160 characters, got ${charCount}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

validate(LINE);
const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE + "\n", "utf8");

const readBack = readFileSync(target, "utf8").replace(/\r?\n$/, "");
if (readBack !== LINE) {
  throw new Error("read-back verification failed");
}

console.log(LINE);
