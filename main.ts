// Entry for make.fun's "One Line Only: The Late-for-Work Excuse Contest"
// (u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40), Node 22,
// standard library only.
//
// The task: one line, 1 to 120 characters — the funniest excuse for being
// late to work. A judge model pairs entries two at a time and picks the
// funnier excuse, weighing whether it really is an excuse for being late,
// whether the twist lands, whether it sounds like something said at the
// office door, whether it stays tight, and whether it finds a fresh angle
// instead of the dead battery, the traffic jam or the oversleep.
//
// The line below is a fresh angle: a lift breakdown, an over-eager crypto
// evangelist, and the politeness trap of not leaving mid-pitch. No traffic,
// no alarm, no flat tyre. It names the lateness, the morning scramble and
// one concrete detail (the lift, the pitch), and it pays off in one breath.
// "Died" beats "broke down" — one punchy verb instead of two flat ones,
// which is the whole point of a one-line excuse: every word has to earn it.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 120 characters, not only whitespace).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = 'The lift died between floors with a man explaining crypto, and it felt rude to leave mid-pitch.';

const MAX_CHARS = 120;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
