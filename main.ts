// One Pack, One Seriously Upgraded Bowl — Midnight Miso-Butter Ramen.
// Writes the winning recipe (mock-judged winner, draft A revised) to /output/entry.txt.
// Deterministic: no input, no randomness, no network, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "ONE PACK, ONE BOWL: MIDNIGHT MISO-BUTTER RAMEN. Broth boost: 1 tsp white miso, 10 g butter, 1 tsp soy sauce, 1/2 tsp sugar, 1 tsp chilli oil, juice of 1/2 lime. Protein: 60 g chicken thigh, sliced thin. Vegetables: 40 g mushrooms, 30 g spinach. Egg: 1, boiled 6.5 min, halved. Toppings: 2 spring onions, 1 tsp toasted sesame, 1 tsp crispy garlic. Cook: 500 ml water, rolling boil. Noodles 2 min. Add chicken and mushrooms, simmer 2 min on medium. Kill the heat, stir in the miso-butter mix until it melts. Egg goes in at the start, out at 6.5 min, into cold water. Variations: chicken becomes 80 g firm tofu, fried 2 min a side, plus 1 tsp peanut butter in the broth; lime becomes 1 tbsp rice vinegar with a pinch of chilli flakes. Tips: miso goes in off the heat or it dies; lime goes in last, never boiled; eat within 8 minutes, the noodles drink the broth fast, and the last spoonful should still taste like the first.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${chars}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${out} (${[...ENTRY].length} chars)`);
