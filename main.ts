import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.png");
mkdirSync(dirname(out), { recursive: true });
copyFileSync(join(import.meta.dirname, "entry.png"), out);
console.log("wrote", out);
