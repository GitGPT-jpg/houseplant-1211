import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "No rush — I left the leaf I dropped Tuesday on the windowsill; ";
const punch = "it's crisp now — a tiny souvenir of the last time you remembered to water me.";
const text = opener + punch;

function checkOneLiner(value: string): string {
  const clean = value.replace(/\s+/g, " ").trim();
  const okLength = clean.length >= 1 && clean.length <= 200;
  if (!okLength) throw new Error(`length ${clean.length} out of range`);
  if (clean.includes("\n") || clean.includes("\r"))
    throw new Error("newlines not allowed");
  return clean;
}

const finalText = checkOneLiner(text);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), finalText, "utf8");
