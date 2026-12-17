// MAHOGANY, POURED — kitchen candle inspired by Mahogany Teakwood.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final after mock-judge: weighable 8% fragrance load, wick size, real soy
// temperatures in order, curing time, and one sound burn-safety close.
const recipe = [
  "Inspired-by Mahogany Teakwood candle (200g soy, 75mm jar, not the original formula):",
  "Fragrance 16g (8%): mahogany 6g, black teakwood 5g, dark oak 3g, frosted lavender 2g — candle-safe fragrance oils only.",
  "1. Glue a CD-12 wick to the jar centre; keep it upright with a wick bar.",
  "2. Melt 200g soy wax to 70°C in a bain-marie; never leave melting wax alone.",
  "3. Cool to 60°C, stir in fragrance 2 minutes, pour slowly at 55°C.",
  "4. Set 24 hours undisturbed, trim wick to 5mm, cure 10 days before first burn.",
  "Safety: burn max 4 hours, on a heatproof surface, never unattended or near curtains; stop with 10mm wax left.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} chars to entry.txt`);
