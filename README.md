# Best One Line of Python - make.fun entry

Bounty: https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875
Deadline (UTC): 2026-12-07T08:10:00Z | Reward pool: $2 | Entry fee: FREE (entryFeeUsd null, verified live 2026-12-07)

## Format
Program at `main.ts` (Node 22+, standard library only) writes one text to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the grader).
Gate: UTF-8 text of 1 to 500 characters, not only whitespace, single line.

## Entry text (197 characters)
```
print('\n'.join(''.join(' .:-=+*#%@'[min(9,(lambda g: g(g,0,complex(x/24-2.1,y/12-1.1),0))(lambda s,z,c,k: k if abs(z)>2 or k>19 else s(s,z*z+c,c,k+1))//2)] for x in range(72)) for y in range(24)))
```

## Run / validate locally
```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
See VALIDATION.md for the recorded validation evidence.
