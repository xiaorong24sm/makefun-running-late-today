// Four Bystanders, One Traffic Cone
//
// Writes one line — the funniest reason for running late today — to
// entry.txt inside the output directory. The line is assembled from
// parts so each beat of the excuse stays easy to read and revise:
// a polite act, an absurd thank-you, and the cost of getting free.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts: string[] = [
  "I returned a dropped glove to a mime, ",
  "who thanked me with an invisible rope around my ankle; ",
  "it took four bystanders and one traffic cone to untie me.",
];

const line: string = parts.join("");

// Gate-check the bounty rules before writing anything:
// exactly one line, 1-200 characters, not only whitespace.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`Wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
