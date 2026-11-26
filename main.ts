// main.ts — entrypoint: confess your worst moment, one line, <=200 chars.
//
// Writes the forged confession to /output/entry.txt (override with
// ENTRY_OUTPUT for local runs). No network, no randomness: the same run
// always produces the same line, so the graded artifact is reproducible.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { gate, pickConfession } from "./confession.ts";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const chosen = pickConfession();
const line = gate(chosen.text);

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");

// Read back and re-gate: never report success for a file that did not land
// byte-identical to the line we chose.
const written = readFileSync(outPath, "utf8");
if (written !== line) throw new Error("round-trip mismatch after write");
gate(written);

const chars = [...line].length;
const bytes = Buffer.byteLength(line, "utf8");
console.log(`wrote ${chars} chars / ${bytes} bytes to ${outPath}`);
console.log(line);
