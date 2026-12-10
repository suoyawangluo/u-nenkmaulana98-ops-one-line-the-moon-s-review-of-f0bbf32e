import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I stir your oceans twice daily, watched one species stare back, and still drift 3.8cm farther each year—beautiful, Earth, but I'm leaving.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
