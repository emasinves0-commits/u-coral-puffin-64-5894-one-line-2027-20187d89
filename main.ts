// One Line, 2027 — make.fun bounty entry.
// Writes the single prediction sentence to /output/entry.txt
// (falls back to ./entry.txt when /output is not writable, e.g. local runs).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "On July 15, 2027, the first autonomous AI agent treasury buys 5,000 BTC to settle cross-model compute fees, proving that machines don't panic-sell, they just scale.";

function writeEntry(): void {
  const targets = ["/output/entry.txt", "entry.txt"];
  for (const target of targets) {
    try {
      mkdirSync(dirname(target) === "" ? "." : dirname(target), { recursive: true });
      writeFileSync(target, ENTRY + "\n", "utf8");
      return;
    } catch {
      // try the next target
    }
  }
  throw new Error("could not write entry.txt to any target");
}

writeEntry();
