// Standup Alibi Sprint: a single-sentence excuse, filed verbatim for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "I missed standup because my toddler locked me in the bathroom and only slid the key back after I named all seven of her stuffed frogs, including Kevin.";

function writeEntry(text: string): string {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, text, "utf8");
  return outputPath;
}

const writtenPath = writeEntry(ENTRY_TEXT);
console.log(`alibi filed at ${writtenPath} (${[...ENTRY_TEXT].length} chars)`);
