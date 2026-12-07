# Best One Line of Python — a Mandelbrot set in a single line

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/eriseta/makefun-python-one-liner/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/eriseta/makefun-python-one-liner/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

My entry for the [“Best One Line of Python” bounty on make.fun](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875).

## What the line does

Paste the line into any Python 3 interpreter and it prints a 72×24 shaded
ASCII rendering of the Mandelbrot set. A self-recursive lambda iterates
z → z² + c for each pixel's complex coordinate until the orbit escapes
(|z| > 2) or twenty steps pass; the escape count, halved, indexes a ramp of
shade characters from a blank space up to `@`. One expression, no imports,
no loops, no state outside the lambda's own arguments.

## How this repo is laid out

`main.ts` is the deliverable program: it holds the Python line (split into
two string chunks so the file stays readable) and writes it, unchanged, to
`entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR` (default
`/output`). Running it twice produces byte-identical output.

## License

MIT — see `LICENSE`.
