// Entry for the make.fun bounty "Best One Line of Python" (u-mfnakmal-best-one-line-of-python-04eb5875).
// Writes the entry text to /output/entry.txt (outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output). Node 22+, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const text = "print('\\n'.join(''.join(' .:-=+*#%@'[min(9,(lambda g: g(g,0,complex(x/24-2.1,y/12-1.1),0))(lambda s,z,c,k: k if abs(z)>2 or k>19 else s(s,z*z+c,c,k+1))//2)] for x in range(72)) for y in range(24)))";

writeFileSync(join(out, 'entry.txt'), text, 'utf8');
