// The cat's one-line resignation: half-empty bowl, unavailable lap,
// and the red dot still at large. Formal, final, under 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Effective immediately, I resign: the bowl was half-empty, the lap was unavailable, and the red dot remains at large. — The Cat";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
