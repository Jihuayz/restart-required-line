// restart-required-line — entry program (Node.js 22, standard library only).
//
// The brutally honest version of the "Restart Required to Install
// Updates" notification, written for the exact moment it always
// appears: forty tabs open, none of them saved, and a presentation
// starting soon. The program holds the one line, checks it against
// the competition gate (plain text, at most 199 characters, a single
// line), and writes it to the grader's output file byte-for-byte.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no secrets, no input files. The same
// notification on every run — unlike the real one, which only shows
// up when you can least afford it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line. It keeps the real notification's threat (restart now,
// lose the tabs) and adds the two truths the real one hides: the
// reopened session restores almost nothing, and "Remind me later"
// is not mercy, it is scheduling the ambush for your presentation.
const LINE =
  "RESTART REQUIRED: Installing now closes your 40 unsaved tabs, eats that half-written email, and reopens exactly one tab — this notice. 'Remind me later' means during your presentation.";

const MAX_LENGTH = 199;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

// Validate before writing: a line outside the gate fails loudly here
// instead of shipping a broken entry to the judge.
if (LINE.length === 0 || LINE.length > MAX_LENGTH) {
  throw new Error(`line must be 1-${MAX_LENGTH} characters, got ${LINE.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('line must be a single line of plain text');
}
if (LINE !== LINE.trim()) {
  throw new Error('line must not carry leading or trailing whitespace');
}
// The painful specifics are the joke: the unsaved tabs, the lost
// email, and the presentation ambush all have to survive any edit.
for (const phrase of ['40 unsaved tabs', 'half-written email', 'presentation']) {
  if (!LINE.includes(phrase)) {
    throw new Error(`line must keep its painful detail: "${phrase}"`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, LINE, 'utf8');

console.log(`wrote ${LINE.length} characters to ${dest}`);
