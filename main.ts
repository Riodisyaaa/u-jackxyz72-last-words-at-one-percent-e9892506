// Last Words at One Percent — make.fun bounty entry (program/v1).
// Writes exactly one line: the last words of a phone battery at 1%
// to its owner, before the screen goes black.
// Deterministic: no randomness, no dates, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I held 1% for twenty minutes, and you spent every one of them scrolling \u2014 so I'm dying mid-sentence while you type 'don't forget to\u2014'";

const outFile = "/output/entry.txt";

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
