// Sell Ice to a Penguin in One Line
// One line, at most 199 characters, that sells ice to a penguin.
// Written to /output/entry.txt — the sealed scorer needs UTF-8 text of
// 1 to 199 characters, not only whitespace, on a single line.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: a penguin already stands on ice, so the free stuff under
// its feet is the "free sample" and the product is the premium upgrade.
// Status is the close — one cube makes its igloo the one the whole
// colony envies — and the sale is framed as scarcity the penguin
// should act on before its neighbours do. At 197 of 199 characters it
// uses nearly the whole budget, so the line reads complete, not cut off.
const LINE =
  "Sir, the ice under your feet is the free sample. This is glacier ice, hand-chipped by emperor penguins and aged 10,000 years — one cube in your igloo and you're the penguin the whole colony envies.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate self-check: refuse to write anything that would fail the gate
// instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`Entry is ${LINE.length} characters; the gate needs 1-199.`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("Entry must be a single non-blank line.");
}

// Create the output directory if it is missing (never delete it).
mkdirSync(OUT_DIR, { recursive: true });

// Write the line exactly, with no trailing newline, so the file is
// one line and nothing else.
writeFileSync(OUT_FILE, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
