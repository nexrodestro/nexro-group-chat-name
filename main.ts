// Group chat name entry for make.fun competition
// u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.
// Writes the chosen name to /output/entry.txt, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The Judge Is Typing… Since Tuesday";

// Gate self-check: 1-140 chars, not only whitespace (competition gate),
// and a single line — a newline would split the name across entry.txt.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry fails gate: name must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
