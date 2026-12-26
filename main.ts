import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry's entire output: one complete grilled cheese recipe sentence, fixed verbatim.
const RECIPE =
  "Spread 1 tbsp mayo on the outsides of two ½-inch sourdough slices, press in 2 tsp grated Parmesan, fill with 1 oz each cheddar and Gruyere, and fry on low 4 minutes per side until golden and oozing.";

// `String.prototype.length` counts UTF-16 code units, matching the judging limit of 200.
// RECIPE is 198; the written file is 199 including the trailing newline.
const MAX_LENGTH = 200;
const outputDir = process.env.OUTPUT_DIR ?? "/output";

assert(
  RECIPE.length > 0,
  "Recipe sentence must not be empty: the entry is a complete, cookable sentence.",
);
assert(
  RECIPE.length <= MAX_LENGTH,
  `Recipe sentence must be at most ${MAX_LENGTH} characters, got ${RECIPE.length}; shorten the wording, not the fixed sentence.`,
);

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${RECIPE}\n`, "utf8");

console.log(RECIPE);
