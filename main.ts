import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "Bitcoin closes tomorrow at $51,600, breaking the $51,570 realized-price wall as Thursday's CPI print fuels the post-Fed-hike rebound.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
