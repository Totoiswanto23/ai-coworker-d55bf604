// AI Coworker One-Liner Sprint — candidate lines considered:
// 1. My AI coworker never takes PTO, so HR gave its unused days to the printer.
// 2. Our AI coworker remembers everything except why we opened this document.
// 3. My AI coworker asked how my weekend was, then added it to the timeline.
// 4. We gave the AI a corner office; it's just a tab I keep losing.
// 5. My AI coworker never gossips—it just turns our gossip into action items
//    with owners and due dates, mostly me.
// Picked #5, then tightened it: "converts ... assigns me three" lands the
// same joke in fewer words and ends on the punchline instead of trailing off.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My AI coworker doesn't gossip; it converts gossip into action items and assigns me three.";

const line = entry.trim();
if (!line || line.includes("\n") || line.length > 120) {
  throw new Error(`Invalid entry: ${line.length} chars, must be one line of 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
