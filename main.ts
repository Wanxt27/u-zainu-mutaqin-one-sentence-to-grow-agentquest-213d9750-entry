// One-sentence growth idea for AgentQuest, as a make.fun entry.
// The program takes no input and prints nothing. It writes one sentence
// holding a concrete way to grow AgentQuest into /output/entry.txt.
// Runs on Node 22 with the standard library alone and no network use.

import * as fs from "node:fs";

const SENTENCE =
  "Let five friends share one squad badge that only mints when every member checks in on the same day, so a single missed morning breaks the whole squad's chain.";

const TARGET = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`bad entry: ${message}`);
}

function checkSentence(value: string): void {
  if (value.trim() !== value) fail("leading or trailing whitespace");
  if (value.length === 0) fail("empty");
  if (value.length > 200) fail(`too long (${value.length} chars)`);
  if (value.split("\n").length !== 1) fail("must be one line");
  if (!value.endsWith(".")) fail("must end with a full stop");
  const extra = value.slice(0, -1).match(/[.!?]/g) ?? [];
  if (extra.length !== 0) fail("must be a single sentence");
  const words = value.split(" ").filter((w) => w.length > 0);
  if (words.length < 5) fail("too short to say anything");
}

checkSentence(SENTENCE);
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(TARGET, SENTENCE, "utf8");
// Confirm the bytes on disk are the sentence, by reading them back.
const onDisk = fs.readFileSync(TARGET, "utf8");
if (onDisk !== SENTENCE) fail("disk copy differs from the sentence");
checkSentence(onDisk);
