// Readable source for the golfed entrypoint: same run-length encoder,
// written out plainly so the one-line main.ts can be checked against it.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const sourceName = readdirSync("/input")[0];
const rawText = readFileSync("/input/" + sourceName, "utf8");
const rows = rawText.trimEnd().split("\n");
rows.shift();

const encoded = rows.map((line) =>
  line.replace(/(.)\1*/g, (run) => run.length + run[0])
).join("\n") + "\n";
writeFileSync("/output/" + sourceName.replace(/\.in$/, ".out"), encoded);
