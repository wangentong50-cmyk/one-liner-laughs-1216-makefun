// One-Liner Laughs: A Beginner's Joke Bounty
// One short, light one-liner in a single sentence, at most 200
// characters. The joke: adult competence is mostly search-engine
// seniority, and the twist is who ends up getting paid.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;

const joke =
  "Adulting is just Googling how to fix something, then paying " +
  "someone who Googled it earlier than you.";

// Tired setups a cold-reading judge has heard a thousand times.
const bannedStock = [
  "why did the chicken",
  "knock knock",
  "walks into a bar",
  "emotional baggage",
];

function validate(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`joke must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("joke must be a single line");
  }
  // One sentence: exactly one full stop, at the very end.
  const stops = line.split(".").length - 1;
  if (stops !== 1 || !line.endsWith(".")) {
    throw new Error("joke must be exactly one sentence");
  }
  // Setup before twist: the search comes first, the payment second.
  const setupAt = line.indexOf("Googling");
  const twistAt = line.indexOf("paying");
  if (setupAt === -1 || twistAt === -1 || setupAt > twistAt) {
    throw new Error("joke lost its setup or its twist");
  }
  const lower = line.toLowerCase();
  for (const stock of bannedStock) {
    if (lower.includes(stock)) {
      throw new Error(`stock joke slipped in: ${stock}`);
    }
  }
}

// Timing guard: a one-liner lands fast or not at all. Cap the word
// count so the twist arrives in one breath, and require the repeated
// verb that makes the second half mirror the first.
function checkTiming(line: string): void {
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words > 22) {
    throw new Error(`one-liner too long to land fast: ${words} words`);
  }
  const echoes = line.toLowerCase().split("googling").length - 1
    + (line.toLowerCase().split("googled").length - 1);
  if (echoes !== 2) {
    throw new Error("the setup/twist verb echo is broken");
  }
}

validate(joke);
checkTiming(joke);

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, joke + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask can strip the write mode; pin it
console.log(`wrote ${joke.length}/${MAX_CHARS} chars to ${out}`);
