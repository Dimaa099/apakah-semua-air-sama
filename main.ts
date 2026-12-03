// Apakah semua air sama? — one-line answer, make.fun entry.
// Writes the single line to /output/entry.txt (or $OUTPUT_PATH),
// validating the competition gate first: UTF-8 text, 1–140 characters,
// a single line, not only whitespace. Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Tidak — kalau semua air sama, kenapa air mata asin, air hujan tawar, dan air mineralmu harganya sepuluh ribu?";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate validation (mirrors the sealed scorer):
// single line, 1–140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1–140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
