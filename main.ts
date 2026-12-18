import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My front door thought I was a burglar and called me to verify myself. I failed.";
if (line.length < 1 || line.length > 140) {
  throw new Error("entry line outside 1-140 characters");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
