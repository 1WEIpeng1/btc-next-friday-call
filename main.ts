// Bitcoin Next Friday: One Number, One Reason
//
// The call, in one line: a dated, exact price and the single mechanism
// behind it. Spot was roughly $47,750-$48,000 on 2026-12-14 after the
// weekend rebound stalled below $48,745, well under the $50,000 round
// number, and spot ETF inflows were lagging the bounce rather than
// confirming it. A bounce nobody funds gets sold: sellers keep control
// under $50,000 and price fades back toward the $46,000 support shelf,
// closing just above it at $46,840 (about 2% under spot, a retest of
// the shelf rather than a break of it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Next Friday, Dec 18, BTC prints $46,840: the rebound failed under $48,745 as ETF inflows lagged, leaving $50,000 sellers in control above $46,000 support.";

// Gate self-check: one line of UTF-8 text, 1 to 160 characters.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line is ${line.length} characters, outside the gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
