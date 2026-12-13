// Entry program for the daily X boost bounty.
//
// The real entry is the set of X posts listed in POSTS.json; this
// program's only job is to hand that file over to the grader. It reads
// POSTS.json from the bot directory and writes an identical copy into
// the output directory, creating the output directory first if needed.
//
// Both locations can be overridden through environment variables so the
// same file can be exercised locally against a scratch folder:
//   MAKEFUN_BOT_DIR     where POSTS.json lives   (default: ".")
//   MAKEFUN_OUTPUT_DIR  where the copy is placed (default: "/output")
//
// Nothing here touches the network, the clock, or any randomness, so
// repeated runs always produce exactly the same bytes.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath: string = join(botDir, "POSTS.json");
const targetPath: string = join(outputDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
