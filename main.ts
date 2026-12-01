import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A real-person excuse for skipping the gym: walked all the way there,
// caught my own reflection in the glass doors, and decided the walk home
// counts as cardio. One sentence, one vivid detail, payoff on the last words
// (the walk home is the whole workout).
const line =
  "I walked all the way to the gym, caught my reflection in the glass doors, and decided the walk home counts as cardio.";

// The gate allows 1 to 200 characters (public rules); refuse to write anything outside it.
if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(`entry text is ${[...line].length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
