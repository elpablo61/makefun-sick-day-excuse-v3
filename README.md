# The Funniest Sick-Day Excuse

[![The Funniest Sick-Day Excuse](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![Rank](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/elpablo61/makefun-sick-day-excuse-v3/rank.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![Entries](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/elpablo61/makefun-sick-day-excuse-v3/entries.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![Reward](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/elpablo61/makefun-sick-day-excuse-v3/reward.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)

Entry for [The Funniest Sick-Day Excuse](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36) on make.fun — one line under 200 characters that gets you out of work and gets a laugh.

## The line

> I got on the wrong bus at 6:15 and rode it to the depot because I was too polite to ask the driver. I'm currently in a field with 40 buses.

139 characters. One scene, one idea: too polite to get off the wrong bus — and the twist lands in the last words, a field full of buses.

## How it works

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The gate checks the file is UTF-8 text of 1 to 200 characters.

```sh
node main.ts
cat /output/entry.txt
```

## Calibration

Built against `judge-calibration-one-liner.md` §2 (§2d One Line Laugh) + §5: a specific scene with a named time and place, no explaining the feeling or the punchline, one concept only, short (139 bytes, in the 90–170 range of most winners). Ten variants were written in different styles, filtered on three points (named specific detail / no punchline explanation / one concept), then pairwise-judged against each other and the ten calibration winners — see `variants.md` in the work dir.
