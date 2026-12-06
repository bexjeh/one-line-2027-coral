import fs from "node:fs";
import path from "node:path";

// One Line, 2027: a single bold sentence predicting Bitcoin, gold or AI in 2027.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
const ENTRY =
  "By 2027, the world's best hedge fund will be run by an AI, and its first trade will be selling every ounce of its gold for Bitcoin at $300,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
