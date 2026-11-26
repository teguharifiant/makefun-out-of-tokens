import { mkdirSync, writeFileSync } from "node:fs";

// Out of Tokens, Mid-Sentence — make.fun bounty
// u-kiencx-out-of-tokens-mid-sentence-00f60233
// The entry is a single line: the error message an AI agent shows when
// it runs out of tokens mid-sentence. It has to be funny on its own,
// with no conversation before it — so the joke is built into the line
// itself: the message runs out of tokens, mid-sentence, right in front
// of the reader. The em dash at the end is the punchline.

const ENTRY =
  "Error 429: Token budget exhausted mid-sentence. The rest of this brilliant answer is available in the DLC, priced at—";

// Gate check, same as the bounty scorer: 1–140 characters, one line,
// not only whitespace. Fail loudly here rather than shipping an entry
// the judge would never see.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("Entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
