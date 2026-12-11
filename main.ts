import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text =
  "No rush — I left the leaf I dropped Tuesday on the windowsill; it's crisp now, a little souvenir of the last time you remembered me.";

if (text.length < 1 || text.length > 200) {
  throw new Error(`Entry length ${text.length} chars (allowed 1-200)`);
}
if (!text.trim() || text.includes("\n")) {
  throw new Error("Entry must be one non-empty line");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
