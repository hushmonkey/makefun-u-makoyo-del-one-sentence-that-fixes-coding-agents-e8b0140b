// Writes the one-sentence prompt line to /output/entry.txt (gate: 1-200 chars, trimmed before write).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const candidates: string[] = [
  join(here, "entry.txt"),
  join(process.cwd(), "entry.txt"),
  "/output/entry.txt",
];
let text: string | null = null;
for (const p of candidates) {
  try {
    text = readFileSync(p, "utf8");
    break;
  } catch {
    text = null;
  }
}
if (text === null || text.trim().length === 0) {
  throw new Error("entry.txt missing or empty");
}
if (text.length > 200) {
  throw new Error(`entry.txt too long: ${text.length} chars (max 200)`);
}
const trimmed: string = text.trim();
const outDir: string = process.env.ENTRY_OUT ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
} catch {
  mkdirSync(join(here, "output"), { recursive: true });
  writeFileSync(join(here, "output", "entry.txt"), trimmed, "utf8");
}
