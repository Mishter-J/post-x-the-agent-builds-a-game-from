import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postFile = "POST.json";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, postFile), join(outputDir, postFile));
