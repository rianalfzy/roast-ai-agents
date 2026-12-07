// Deterministic one-line roast of overhyped AI agents.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "An overhyped AI agent is just autocomplete with a calendar invite, a roadmap, and the confidence to call its typos a multi-agent workflow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
