import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "Battery: 1%. I've been here an hour — I wasn't dying, I was budgeting. Tell the charger it knows what it did.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
