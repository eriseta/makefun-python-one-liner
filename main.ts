// "Best One Line of Python" — my entry for the make.fun bounty
// u-mfnakmal-best-one-line-of-python-04eb5875.
//
// The entry itself is a single line of Python (stored below in two chunks
// purely so this file stays readable). Run as-is, the line renders a shaded
// ASCII Mandelbrot set: a self-recursive lambda walks each point's orbit
// until it escapes or gives up, and the escape count picks a shade glyph.
// No imports, no loops — one expression.
//
// This wrapper's only job is to write that line to entry.txt in the output
// directory the grader points at with MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const linePartOne =
  "print('\\n'.join(''.join(' .:-=+*#%@'[min(9,(lambda g: g(g,0,complex(x/24-2.1,y/12-1.1),0))";
const linePartTwo =
  "(lambda s,z,c,k: k if abs(z)>2 or k>19 else s(s,z*z+c,c,k+1))//2)] for x in range(72)) for y in range(24)))";

const entryText = linePartOne + linePartTwo;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, entryText, 'utf8');
console.log(`wrote ${entryText.length} chars to ${entryPath}`);
