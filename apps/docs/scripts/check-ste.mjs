// Checks the mechanical ASD-STE100 rules: at most 25 words in a sentence, no contractions, no em dashes.
import { readdirSync, readFileSync } from "node:fs";
const dir = new URL("../src/content/docs/", import.meta.url);
let errors = 0;
for (const f of readdirSync(dir, { recursive: true }).filter((f) => /\.mdx?$/.test(f))) {
  const body = readFileSync(new URL(f, dir), "utf8").replace(/^---[\s\S]*?\n---/, "").replace(/^import .*$/gm, "");
  for (const line of body.split("\n")) {
    for (const cell of line.split("|")) {
      const text = cell.replace(/<[^>]*>/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/`[^`]*`/g, "code").replace(/\[\^\d+\]:?/g, "");
      for (const s of text.split(/(?<=[.?!:])\s+/)) {
        const n = s.split(/\s+/).filter((w) => /\w/.test(w)).length;
        const why = n > 25 ? `${n} words` : /\b\w+(n't|'re|'ll|'ve)\b/i.test(s) ? "contraction" : s.includes("\u2014") ? "em dash" : "";
        if (why) { errors++; console.error(`${f}: ${why}: ${s.trim()}`); }
      }
    }
  }
}
console.log(errors ? `${errors} problem(s)` : "STE check: ok");
process.exit(errors ? 1 : 0);
