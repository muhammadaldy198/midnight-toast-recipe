import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// One pan, four pantry staples, sweet heat against a jammy yolk.
const recipe = "Midnight Gochujang-Butter Egg Toast. One thick slice of milk bread; 1 tbsp butter, 2 tsp gochujang, 1 egg, 1 tsp sesame seeds. Melt half the butter in a small pan, stir in the gochujang until glossy and brick-red, then fry the egg in it 2 minutes so the white gets lacy, caramelised edges and the yolk stays jammy. Toast the bread in the same pan with the rest of the butter, 1 minute a side, until crisp and golden. Slide the egg on top, spoon over every drop of the sweet-hot butter, scatter the sesame, and eat it over the pan.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
chmodSync("/output/entry.txt", 0o644);
