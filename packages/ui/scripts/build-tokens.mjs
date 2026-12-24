// Writes src/tokens.css from src/tokens.json, the one source of design values.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const at = (p) => new URL(`../src/${p}`, import.meta.url);

export function toCss(tokens) {
  const { role, topic, color, ...plain } = tokens;
  const lines = [];
  for (const [group, values] of Object.entries(plain))
    for (const [name, value] of Object.entries(values)) lines.push(`  --fc-${group}-${name}: ${value};`);
  for (const [name, shades] of Object.entries(color))
    for (const [shade, value] of Object.entries(shades)) lines.push(`  --fc-${name}-${shade}: ${value};`);
  for (const [name, hue] of Object.entries(role))
    for (const shade of Object.keys(color[hue])) lines.push(`  --fc-${name}-${shade}: var(--fc-${hue}-${shade});`);
  // data-topic sets the colours of everything inside it, so a component never names a hue.
  // data-color does the same for a Project, whose colour must not change when a topic's does.
  const rule = (selector, hue) => `${selector} { ${Object.keys(color[hue]).map((shade) => `--fc-topic-${shade}: var(--fc-${hue}-${shade});`).join(" ")} }`;
  const topics = [
    ...Object.entries(topic).map(([name, hue]) => rule(`[data-topic="${name}"]`, hue)),
    ...Object.keys(color).filter((hue) => hue !== role.alert).map((hue) => rule(`[data-color="${hue}"]`, hue)),
  ];
  return `/* Generated from tokens.json by "pnpm --filter @frutero/ui tokens". Do not edit. */\n:root {\n${lines.join("\n")}\n}\n${topics.join("\n")}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(at("tokens.css"), toCss(JSON.parse(readFileSync(at("tokens.json"), "utf8"))));
}
