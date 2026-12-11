import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line, at most 200 characters: the funniest excuse for being late.
// The excuse is built in parts so the joke lands as a single line.
const excuse =
  "Sorry I'm late \u2014 I tried to leave on time, " +
  "but my bed filed a formal complaint, HR got involved, " +
  "and I had to attend the mediation.";

// The grader runs `node /bot/main.ts` with cwd `/` and sets
// MAKEFUN_OUTPUT_DIR; fall back to /output when it is unset.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outputDir, "entry.txt");

mkdirSync(dirname(entryFile), { recursive: true });
writeFileSync(entryFile, excuse, "utf8");
