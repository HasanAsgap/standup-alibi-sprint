// Standup Alibi Sprint: read entry.txt, validate it, copy it to the output directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");
const text = readFileSync(join(botDir, "entry.txt"), "utf8");
if (text.trim().length === 0) throw new Error("entry.txt is empty or only whitespace");
if (text.length > 180) throw new Error(`entry.txt is ${text.length} characters, over the 180 limit`);
if (text.includes("\n")) throw new Error("entry.txt must be a single line");
if (text !== text.trim()) throw new Error("entry.txt must not start or end with whitespace");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
console.log(`wrote entry.txt (${text.length} characters)`);
