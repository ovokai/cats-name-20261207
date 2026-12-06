// Your Cat's Name and Why It's Called That — one-line entry.
//
// The program writes a single line of plain text — the cat's name and the
// story behind it — to entry.txt in the output directory. The grader reads
// /output/entry.txt (MAKEFUN_OUTPUT_DIR), and the sealed scorer requires
// UTF-8 text of 1 to 280 characters, not only whitespace.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a ridiculous-but-believable naming story. The cat is
// fictional; the reason is specific and memorable — named after the bill
// he arrived with, and what he has cost ever since.
const ENTRY_LINE =
  "My cat is called Tax Return — he turned up the week my audit letter arrived, and he has cost me exactly as much ever since.";

// Sandbox safety: the grader runs `node /bot/main.ts` with cwd `/`,
// /bot read-only, and MAKEFUN_OUTPUT_DIR=/output (a mounted directory).
// Never delete or chmod OUT_DIR itself — only clear its contents.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }
  const outFile = join(OUT_DIR, "entry.txt");
  writeFileSync(outFile, ENTRY_LINE + "\n", "utf8");
  chmodSync(outFile, 0o644);
  console.log(ENTRY_LINE);
}

main();
