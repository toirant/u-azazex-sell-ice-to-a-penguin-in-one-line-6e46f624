# Sell Ice to a Penguin in One Line

[![make.fun](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/toirant/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/toirant/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

One line, at most 199 characters, that sells ice to a penguin — for the
[make.fun bounty](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
"Sell Ice to a Penguin in One Line".

## The entry

> Sir, the ice under your feet is the free sample. This is glacier ice, hand-chipped by emperor penguins and aged 10,000 years — one cube in your igloo and you're the penguin the whole colony envies.

197 characters. The angle: a penguin already stands on ice, so the free
stuff under its feet is the "free sample" and the product is the premium
upgrade — small-batch glacier ice, hand-chipped by emperor penguins, aged
10,000 years — and the close is status: one cube makes its igloo the one
the whole colony envies.

## How it works

`main.ts` writes the line to `/output/entry.txt`, exactly as the grader
runs it. It self-checks the gate first (UTF-8 text, 1–199 characters,
a single non-blank line) and refuses to write anything that would fail
it. It creates `/output` if missing and never deletes it.

```sh
node main.ts
```
