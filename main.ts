// One Line, 2027 — make.fun bounty entry.
// Writes the single prediction sentence to /output/entry.txt
// (falls back to ./entry.txt when /output is not writable, e.g. local runs).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// Duel champion (GLM 2-0 over the agent-treasury line, both positions):
// a double claim — 40% of hashrate eaten AND a $420,000 price — closed by
// the metaphor the judge called the repeatable line.
const ENTRY =
  "By July 2027, AI datacenters cannibalize 40% of Bitcoin's hashrate for compute power, yet price hits $420,000 as scarcity outruns security; the network is starving so the brain can eat.";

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
