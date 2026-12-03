# The Worst Review Comment, One Line

[![make.fun bounty](https://make.fun/badge/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61.svg)](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61)
[![rank](https://make.fun/badge/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61/tur991/worst-review-comment/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61)
[![reward](https://make.fun/badge/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61/tur991/worst-review-comment/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61)

An entry in make.fun's [The Worst Review Comment, One Line](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61)
bounty: one code review comment, the single line a reviewer could leave on a
pull request that makes its author close the laptop and go for a walk.

> Adding a retry to a race condition just gives the race more chances to win.

## Run

`main.ts` writes the line to `/output/entry.txt` (or to `out/entry.txt` when
`MAKEFUN_OUTPUT_DIR` is set), which is the whole deliverable:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node.js 22.18 or later runs `main.ts` as it is, with nothing installed.

## Files

- `main.ts` — the entrypoint the grader runs; holds the line and writes it out.
- `LICENSE` — MIT.

Built with an AI coding agent, whose session transcripts go with the entry.
