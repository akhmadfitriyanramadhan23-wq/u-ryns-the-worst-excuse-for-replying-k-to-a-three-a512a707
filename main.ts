// The Worst Excuse for Replying k to a Three-Paragraph Message.
// main.ts writes the one-line excuse (one sentence, 262 characters)
// to /output/entry.txt. Node 22 stdlib only; deterministic; no network.
//
// Joke shape (winner template: rule -> literal violation -> flat consequence,
// three escalating beats + punchline as a quoted artifact):
//   beat 1: read all three paragraphs, naming one concrete scene inside them
//           (landlord taping the eviction notice to the door)
//   beat 2: drafted a footnoted reply (a text message with footnotes)
//   beat 3: thumb slipped, phone sent the first letter as a down payment
//   punchline: the heartbreak now has a receipt that just says k.
// Ends on the image, never on an explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I read all three paragraphs, including the bit where your landlord taped the eviction notice to your door, drafted a footnoted reply, then my thumb slipped and my phone sent the first letter as a down payment — now your heartbreak has a receipt that just says k.";

const MAX_CHARS = 280;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// One sentence: exactly one terminal period, and no sentence break inside.
if ((ENTRY.match(/\./g) || []).length !== 1 || ENTRY.includes(". ")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
