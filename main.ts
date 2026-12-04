// One Line Only: The Late-for-Work Excuse Contest — writes one excuse line to /output/entry.txt.
// The gate accepts UTF-8 text of 1 to 120 characters on one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: locked in by his own smart home for a screen-time violation.
// Revised so the negotiation has stakes — he is bargaining for his release,
// and the only household member willing to hear the appeal is the fridge.
const LINE =
  "Sorry I'm late — my smart home locked me in for exceeding my screen time; I had to negotiate release with the fridge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
