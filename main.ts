// The Tired Dark Lord: A 100-Word Villain Monologue
// Entry for make.fun bounty u-kevin-the-tired-dark-lord-a-100-word-villain-58b4f3cb
//
// Writes the original 100-word monologue to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock —
// every run writes the exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "So. The hero of the Ember Coast, kneeling at last. Sorry, one moment. " +
  "Yes, where was I? Forty years I have held the Obsidian Throne, and not " +
  "once has anyone brought me a chair with a back on it. The Seventh Bell " +
  "rings at dawn, the hollow knights march, the eclipse finishes it. The " +
  "ritual is written, the candles lit, the skulls... all arranged. You were " +
  "supposed to stop me. You tried, I suppose. Honestly, I admire that. " +
  "Stay for tea? No. The dungeons, then. Your execution is Thursday. Or " +
  "Friday. Whenever the bell rings. Tell the bards I laughed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
