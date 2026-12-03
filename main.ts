// Sell a Comb to a Bald Man in One Line
// make.fun bounty: u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
// The program writes a single sales line (at most 199 characters) to
// /output/entry.txt. The humour has to come from the mismatch itself:
// a comb sold to a man with no hair, pitched with total conviction.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The pitch. It names the thing, gives a price, and turns the baldness
// into the selling point: zero tangles, zero bad hair days, zero upkeep.
// The closer reframes the sale — he is not buying a comb, he is buying
// the confidence, and great hair is 10% hair and 90% confidence.
const LINE =
  "Only $4, sir — and it's the last comb you'll ever need. " +
  "Zero tangles, zero bad hair days, zero upkeep. " +
  "Buy it once, keep it forever — great hair is 10% hair, 90% confidence.";

const MAX_CHARS = 199;

function main(): void {
  // One line, no trailing newline games: the gate counts characters.
  const text = LINE.trim();

  if (text.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);

  console.log(`Wrote ${text.length} characters to ${outPath}`);
  console.log(text);
}

main();
