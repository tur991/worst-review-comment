// main.ts — hands this entry in.
//
// The competition runs this program in a sandbox with no network, twice, and
// both runs must write the same bytes. Its one deliverable is a single line of
// text at <output>/entry.txt: the worst code review comment a reviewer could
// leave on a pull request.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

/** The entry: one review comment, one line, at most 160 characters. */
const REVIEW_COMMENT =
  "Adding a retry to a race condition just gives the race more chances to win.";

/** `/output` in the grader, an `out/` folder when run by hand. */
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entryPath = join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true, mode: 0o755 });
await writeFile(entryPath, `${REVIEW_COMMENT}\n`, { encoding: "utf8", mode: 0o644 });

console.log(`wrote ${REVIEW_COMMENT.length} characters to ${entryPath}`);
