import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const openingStars = "★★★☆☆ 2:17 a.m. performance review: ";
const closingVerdict =
  "you boiled me while typing 'resilient' in your self-review. I was the only deadline you met all quarter.";
const reviewLine = openingStars + closingVerdict;

const scriptDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), reviewLine + "\n", "utf8");
console.log(`wrote entry.txt from ${scriptDir}`);
