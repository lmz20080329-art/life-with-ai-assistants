import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI assistant remembers what I said in March, so I now lose arguments to my past self — with citations.";

if (line.length < 1 || line.length > 140 || /[\r\n]/.test(line) || !line.trim()) {
  throw new Error(`Invalid entry: ${line.length} characters, must be a single line of 1-140.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
