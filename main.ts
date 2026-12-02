import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "One kilo, no sad gym pizza: stir 250g strong flour with 170g Greek yogurt, yeast and salt; rest 20 minutes, then stretch it over an oiled tray. Spread 120g tomato passata, add 180g mozzarella and 60g Parmesan, then pile on 180g cooked chicken and 30g turkey pepperoni. Bake at 250°C for 12–15 minutes until the edges blister and the cheese pulls in long strands. The yogurt dough stays chewy, the chicken turns smoky at the tips, and the whole pizza lands around 165g protein—big enough to share, good enough to argue over.";
const outDir = process.env.OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
