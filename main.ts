import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for a more specific everyday detail: flossing is the small lie
// a connected toothbrush could plausibly catch, score, and act on.
const prediction =
  "In 2030, your toothbrush will snitch on your flossing, dock your health score, and book the dentist appointment you keep avoiding.";

if (prediction.length < 1 || prediction.length > 180) {
  throw new Error(`prediction length ${prediction.length} is outside 1-180`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), prediction, "utf8");
