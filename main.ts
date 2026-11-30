// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour to /output/entry.txt.
// Node 22, standard library only, no network, no randomness, fully deterministic.
// The recipe text lives in DONUT_RECIPE below; it is validated (non-empty,
// at most 1000 characters) before being written, so a bad edit fails loudly.
import { mkdirSync, writeFileSync } from "node:fs";

const DONUT_RECIPE = `1 KG HIGH-PROTEIN DONUTS - pillowy and golden, never greasy.

DOUGH: 1000 g high-protein flour, 12 g instant yeast, 90 g sugar, 16 g salt, 3 eggs (~150 g), 450 ml milk (35 C), 80 g butter.

1. MIX & KNEAD: Stir flour, yeast, sugar and salt. Add eggs and milk; mix to a dough. Knead 10-12 min until smooth and stretchy, then work in the butter, 5 more min until glossy.
2. FIRST PROOF: Cover; rise 60-75 min at 28 C until doubled.
3. SHAPE: Roll 1.5 cm thick, cut 8 cm rings, rest 20 min.
4. SECOND PROOF: 30-40 min until puffy.
5. FRY: Oil at 175 C, 60-90 sec per side until deep golden. Drain on a rack, not paper.

TOPPINGS: (1) Vanilla glaze - 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla. (2) Cinnamon sugar - 100 g sugar + 2 tsp cinnamon, toss while warm.

TIPS: 1) Keep oil at 175 C - too cool and donuts soak up grease. 2) Do not over-proof: if a poke leaves a dent that springs back slowly, fry now. 3) Eat within 2 hours or store airtight; a 10-sec microwave refresh restores softness.`;

// The entry must be a single non-empty recipe within the 1000-character limit.
if (DONUT_RECIPE.length === 0 || DONUT_RECIPE.length > 1000) {
  console.error(`Invalid recipe length: ${DONUT_RECIPE.length} characters`);
  process.exit(1);
}

// Write the recipe to the given path, creating /output first if needed.
function writeEntry(path, text) {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry("/output/entry.txt", DONUT_RECIPE);
console.log(`Wrote /output/entry.txt (${DONUT_RECIPE.length} characters)`);
