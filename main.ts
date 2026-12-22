// Kitchen Perfumery: an inspired-by J'adore recipe.
// An original home blend built from the public note families — fruity
// top, white-floral heart, soft musky base — written for a beginner
// with fragrance oils, perfumer's alcohol and one small spray bottle.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Golden Hour, an inspired-by J'adore kitchen perfume (not the original formula). For one 15 ml spray bottle you need 8.5 g perfumer's alcohol and these fragrance oils, in drops.",
  "Base: musk 3, vanilla 2, cedar 2, blackberry 1. Heart: jasmine 4, tuberose 2, freesia 2, rose 2, violet 1, plum 1, lily-of-the-valley 1, orchid 1. Top: pear 3, melon 1, magnolia 2, peach 1, mandarin 2, bergamot 2.",
  "Put the alcohol in a clean glass bottle, add the base oils first and swirl, then stir in the heart oils one by one. Add the top oils last, cap and shake gently for 30 seconds until clear.",
  "Rest it in a dark cupboard for 2 weeks, shaking once a day for the first week, then spray lightly. Label the bottle with the date you mixed it and use it within 6 months. Patch-test one spray on your inner elbow and wait 24 hours; skip it if skin reddens or itches, and keep it off broken skin.",
].join("\n");

if (recipe.length + 1 > 900) {
  throw new Error(`Recipe is ${recipe.length + 1} characters with newline; the limit is 900.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${recipe}\n`, "utf8");
console.log(recipe);
