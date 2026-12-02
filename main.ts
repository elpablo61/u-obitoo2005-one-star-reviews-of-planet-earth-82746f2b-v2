// One-Star Reviews of Planet Earth — entry runner.
// Copies entry.txt verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt and prints
// it to stdout. Output must stay byte-identical to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "entry.txt"), "utf8");
if (text.length === 0) {
  console.error("entry.txt is empty; refusing to write an empty entry.");
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
process.stdout.write(text);
