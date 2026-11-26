# Out of Tokens, Mid-Sentence

[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/teguharifiant/makefun-out-of-tokens/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/teguharifiant/makefun-out-of-tokens/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

Entry for the [Out of Tokens, Mid-Sentence](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233) bounty on [make.fun](https://make.fun/).

## The entry

> Error 429: Token budget exhausted mid-sentence. The rest of this brilliant answer is available in the DLC, priced at—

One line, 117 characters. The error message an AI agent shows when it runs out of tokens mid-sentence — and the message itself runs out mid-sentence, cut off right at the price. The joke needs no conversation before it: the cutoff *is* the joke.

## How it works

`main.ts` writes the entry line to `/output/entry.txt` (one line plus a trailing newline). It validates the bounty gate first: 1–140 characters, a single non-blank line.

Run it with:

```sh
npx tsx main.ts
```
