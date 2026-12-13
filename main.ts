// Funniest One-Line Review of Being Human Wins
// Repair check: this comment-only edit must keep the output byte-identical.
// A deterministic Node program that writes a single product-review
// sentence about being human, closed by a star rating, to
// /output/entry.txt with no trailing newline.

import * as fs from "node:fs";
import * as path from "node:path";

const review: string =
  "Being human: gorgeous open world, but I keep walking into rooms, " +
  "forgetting the quest, and backtracking to trigger the memory. ★★☆☆☆";

// Gate checks: the entry must be one non-empty line, at most
// 180 characters, and at most 25 words including the rating.
function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function assertGate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.length > 180) {
    throw new Error(`entry is ${text.length} characters, over the 180 gate`);
  }
  const words = countWords(text);
  if (words > 25) {
    throw new Error(`entry is ${words} words, over the 25-word limit`);
  }
  if (!/[★☆]{5}$/.test(text)) {
    throw new Error("entry must end with a five-star rating");
  }
}

assertGate(review);

const outputDir = "/output";
fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, review, "utf8");

console.log(
  `wrote ${outputPath}: ${review.length} characters, ` +
    `${countWords(review)} words`,
);
