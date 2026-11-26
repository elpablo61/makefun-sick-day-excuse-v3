import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Sick-Day Excuse — one line, under 200 characters.
// A real-person text message: wrong bus, too polite to get off, stranded at the depot.
// Gate: entry.txt must be UTF-8 text of 1 to 200 characters — this line is 139.
// Finisher v3: re-counted 139 chars, line unchanged; output keeps the trailing newline.
const line =
  "I got on the wrong bus at 6:15 and rode it to the depot because I was too polite to ask the driver. I'm currently in a field with 40 buses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
