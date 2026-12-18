// thinking: The joke must sound like a cat, not an office worker on leave.
// thinking: Drafts leaned on generic "away from desk" lines; the strongest
// thinking: angle is a power grab — the human left, so the cat promoted
// thinking: itself, treats the inbox like objects on a desk to knock off,
// thinking: and makes the food bowl the only real escalation path.
// thinking: Sign-off "The Cat (CEO)" lands the authority flip in two words.
// thinking_revised: Tightened the escalation gag — an earlier draft ended
// thinking_revised: with a sunny-spot aside, which diluted the punch.
// thinking_revised: "Refill the bowl; I may reconsider" makes the reader's
// thinking_revised: only leverage explicit and keeps every clause cat-logic:
// thinking_revised: reviewed -> ignored -> knocked off the desk.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "AUTO-REPLY: My human left for vacation and left ME in charge. Your email has been reviewed, ignored, and knocked off the desk. Refill the bowl; I may reconsider. — The Cat (CEO)";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1..200`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
