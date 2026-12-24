import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { toCss } from "../scripts/build-tokens.mjs";
import tokens from "../src/tokens.json" with { type: "json" };

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const AA = 4.5;

it("tokens.css is up to date with tokens.json", () => {
  expect(readFileSync(new URL("../src/tokens.css", import.meta.url), "utf8")).toBe(toCss(tokens));
});

describe("text contrast is WCAG AA", () => {
  it.each(Object.entries(tokens.color))("on a %s fill", (_, c) => {
    expect(contrast(c["on-fill"], c.fill)).toBeGreaterThanOrEqual(AA);
  });
  it.each(["on-paper", "on-paper-soft"])("%s", (name) => {
    expect(contrast(tokens.text[name], tokens.ground.paper)).toBeGreaterThanOrEqual(AA);
  });
  it.each(["on-black", "on-black-soft"])("%s, also on graphite", (name) => {
    expect(contrast(tokens.text[name], tokens.ground.black)).toBeGreaterThanOrEqual(AA);
    expect(contrast(tokens.text[name], tokens.ground.graphite)).toBeGreaterThanOrEqual(AA);
  });
});

it("each topic has its own colour, and none uses the alert colour", () => {
  const hues = Object.values(tokens.topic);
  expect(new Set(hues).size).toBe(hues.length);
  expect(hues).not.toContain(tokens.role.alert);
});
