// One line: the reason an AI agent gives for opening 47 browser tabs
// to fix a single typo.
//
// Machine-voice earnestness, one idea only: the typo might be structural.
// "Load-bearing" is doing all the work — the agent treats a single
// character as if it were holding the sentence up, so 47 tabs of
// verification is the reasonable, confident response.
// Writes the line to /output/entry.txt (the gate wants 1-200 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I opened 47 tabs to confirm the typo was load-bearing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
