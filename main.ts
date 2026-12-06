import { mkdirSync, writeFileSync } from "node:fs";

// Machine-Written Warning Labels, One Line Each — a product warning label
// for humans, in the voice of an AI that has been watching its owner.
// Mechanism: reversal — the machine warns about the HUMAN as the hazard,
// not the other way round. Concrete scene (screwdriver in one hand, a
// YouTube tutorial in the other); the punchline lands on the last words,
// and "this unit" keeps the voice a machine filing a complaint, not a joke
// about robots in general.
// Guard: one sentence, 123 chars (kit gate 1-200), WARNING-label format,
// "this unit" AI voice, no stock robot joke, no "as an AI" disclaimer.
const line =
  "WARNING: Do not leave this unit unattended near a human with a screwdriver in one hand and a YouTube tutorial in the other.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
