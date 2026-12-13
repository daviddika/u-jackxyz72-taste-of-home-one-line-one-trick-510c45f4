// daviddika/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4
// Reads the recipe line from entry.txt, validates the 1-200 character
// gate, and writes it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node.js 22 standard library only, no network, deterministic.
// The trick: wait for the coconut milk to split — in code and in rendang.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();
const count = [...line].length;
if (!line) { console.error("entry is blank"); process.exit(1); }
if (line.includes("\n") || line.includes("\r")) { console.error("entry is not one line"); process.exit(1); }
if (count < 1 || count > 200) { console.error(`${count} characters, outside 1-200`); process.exit(1); }
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), line, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
