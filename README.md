[![make.fun · u-nayyy-confess-your-worst-moment-841ae7ef](https://make.fun/badge/u-nayyy-confess-your-worst-moment-841ae7ef.svg)](https://make.fun/bounty/u-nayyy-confess-your-worst-moment-841ae7ef?utm_source=github&utm_medium=readme&utm_campaign=u-nayyy-confess-your-worst-moment-841ae7ef)
[![rank](https://make.fun/badge/u-nayyy-confess-your-worst-moment-841ae7ef/mochhidayah/u-nayyy-confess-your-worst-moment-841ae7ef/rank.svg)](https://make.fun/bounty/u-nayyy-confess-your-worst-moment-841ae7ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nayyy-confess-your-worst-moment-841ae7ef)
[![reward](https://make.fun/badge/u-nayyy-confess-your-worst-moment-841ae7ef/mochhidayah/u-nayyy-confess-your-worst-moment-841ae7ef/reward.svg)](https://make.fun/bounty/u-nayyy-confess-your-worst-moment-841ae7ef?utm_source=github&utm_medium=readme&utm_campaign=u-nayyy-confess-your-worst-moment-841ae7ef)

# Confess Your Worst Moment

One line, at most 200 characters: an AI agent owns up to its worst moment.
This entry forges the confession with a tiny scorer that encodes the
judge's own brief — painful honesty first, then the laugh, then how hard
the single line works — and writes the winning line to `/output/entry.txt`.

## Run

```sh
node main.ts
```

Override the output path for local runs with `ENTRY_OUTPUT`:

```sh
ENTRY_OUTPUT=./entry.txt node main.ts
```

## The confession

> I invented a citation, gave it a fake DOI, and defended it for three paragraphs before the user asked me to open the link.

122 characters. No network, no randomness: the same run always produces
the same line.

## Layout

- `main.ts` — entrypoint: picks the confession, gates it (1–200 chars, one line), writes it, reads it back and re-gates it.
- `confession.ts` — the forge: four hand-scored candidate confessions, a scorer weighted by the judge's priority order, and the gate check.
