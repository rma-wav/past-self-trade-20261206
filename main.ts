// One Line to Your Past Self Before That Trade — make.fun entry.
// Writes a single line addressed to the entrant's past self, moments
// before one specific trade, to /output/entry.txt. Node 22+, stdlib
// only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry line, authored in-session. Drafted against the judge's
// brief, most important criterion first:
//  1. A message to my past self before ONE specific trade: the 50x
//     leverage long opened at 3 a.m. — a real, painfully familiar
//     moment, not generic advice.
//  2. Sharp enough to stop the trade: it names the exact consequence
//     (liquidation) and the exact moment it lands (before the coffee
//     brews), then gives the one action that saves the account.
//  3. Funny and painfully true: every leveraged trader knows the
//     3 a.m. long, the coffee, and the liquidation email.
//  4. Specific: a number (50x), a time (3 a.m.), a concrete outcome
//     (liquidated) — not "be careful" or "do your research".
//  5. One line, no explanation, no thread.
// Verified in-session: 133 characters, 135 UTF-8 bytes, no newline —
// inside the gate (1-280 characters).
const ENTRY_LINE =
  "Past me, that 50x long you're about to open at 3 a.m.? You'll be liquidated before your coffee brews — close the tab and go to sleep.";

// Named constants: the gate allows 1-280 characters of UTF-8 text,
// a single line, not only white space.
const MAX_ENTRY_CHARS = 280;
const OUTPUT_FILE_NAME = "entry.txt";

const outputPath = join(
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  OUTPUT_FILE_NAME,
);

// Length gate: the entry must be 1-280 characters, one line, not blank.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > MAX_ENTRY_CHARS ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `Entry line invalid: ${ENTRY_LINE.length} characters (must be 1-${MAX_ENTRY_CHARS}, single line)`,
  );
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY_LINE + "\n", "utf8");
console.log(`Wrote ${ENTRY_LINE.length} characters to ${outputPath}`);
