// Prediction: Solana's Lowest Price in the Next 24 Hours
// Writes one line to /output/entry.txt: a single predicted lowest SOL price
// in USD for the next 24 hours, plus a short reason why.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "SOL hits a $55.40 low in the next 24 hours: a 17% weekly slide already broke today's $58.68 low, and the Dec 6 $56.49 support is next to fail.";

// The gate requires 1 to 180 characters; fail loudly instead of writing
// an invalid entry.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}`);
