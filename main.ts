// Explain make.fun to a Grandma — entry for
// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
//
// One short, warm explanation, written for a grandma who has never
// heard of any of this: the village fair's baking contest, but online.
// People and their AI helpers build little programs, enter them in
// bounties, judges score every entry in the open, and the best three
// share the $3 prize pot. Deterministic: no network, no input files,
// the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, it's the village fair's baking contest, but online: " +
  "folks and their AI helpers write little programs, enter them in " +
  "bounties, and kind judges taste every one in the open. The best " +
  "three share a $3 prize pot, and the whole village watches and " +
  "asks for the recipe.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
