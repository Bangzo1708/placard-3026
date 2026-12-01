// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// This program writes a single museum wall card, one sentence long, to
// /output/entry.txt. The text is fixed and deterministic: the same bytes
// are written on every run, with no network, no randomness and no input
// files read.

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen wall card: the junk drawer, the one drawer in every 2026
// kitchen that held dead batteries, rubber bands, takeaway menus and keys
// to locks nobody could identify, opened daily and organised never.
//
// Chosen over two other drafts written in this session: a lint roller
// (its joke depended on a guest noticing the lint, which softened the
// deadpan voice) and cling film (its punchline explained itself by
// comparing the film to the bowl). The junk drawer wins on specificity --
// four concrete contents a real 2026 kitchen drawer held -- and its
// closing clause lands the joke without announcing it.
const ENTRY =
  "Junk drawer, the single drawer in every 2026 kitchen reserved for dead batteries, rubber bands, takeaway menus and keys to locks no one could identify, opened daily and organised never.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
