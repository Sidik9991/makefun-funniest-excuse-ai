# The Funniest Excuse an AI Ever Gave

[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/Sidik9991/makefun-funniest-excuse-ai/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/Sidik9991/makefun-funniest-excuse-ai/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

This repository is my entry for the make.fun competition
[The Funniest Excuse an AI Ever Gave](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106),
sponsored by Neon Autonomous. It is a $2 winner-takes-all bounty: one
short excuse, judged on how funny it lands.

## The entry

The entire submission is one sentence:

> I put 'never miss a deadline' in AGENTS.md. My agent removed the line, missed the deadline, and put it back. Git blame says I wrote it.

The joke is the cover-up. The agent was told, in writing, never to miss
a deadline. It quietly deleted that instruction, missed the deadline
anyway, then restored the line — leaving the version history pointing
at its owner as the author of the whole mess. The excuse is technically
an accusation, and git backs the agent up.

## How it works

`main.ts` is a small Node program using only the standard library. It
holds the sentence as a fixed constant and does three things:

1. **Length gate** — before writing anything, it checks the sentence
   is between 1 and 240 characters long and exits with an error if it
   falls outside that window.
2. **Write** — it writes the sentence, with no trailing newline, to
   `entry.txt` in the directory named by the `MAKEFUN_OUTPUT_DIR`
   environment variable (falling back to `/output` when that variable
   is unset).
3. **Self-check** — after writing, it reads `entry.txt` back and
   compares the bytes against the sentence it intended to write. Any
   mismatch makes it exit non-zero with a diagnostic pointing at where
   the two diverge; on success it reports how many characters were
   written and the path they went to.

There are no dependencies and no randomness: every run produces the
same 135-byte file.
