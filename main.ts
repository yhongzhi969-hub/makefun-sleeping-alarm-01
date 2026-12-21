import { mkdirSync, writeFileSync } from "node:fs";
// One-line excuse for sleeping through the alarm, written exactly as judged.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "My alarm went off, I negotiated, and it accepted snooze as a legally binding counteroffer; then my cat sat on the phone and enforced the ruling.\n");
