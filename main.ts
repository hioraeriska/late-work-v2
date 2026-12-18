import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const doorCall = "My front door thought I was a burglar and called me ";
const selfCheck = "to verify myself. I failed.";
const line = doorCall + selfCheck;
if (line.length < 1 || line.length > 140) {
  throw new Error("entry line outside 1-140 characters");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
