import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { toCss } from "../scripts/build-tokens.mjs";
import { projectColors } from "../src/project-color.ts";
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

it("the pressed main button keeps its text readable", () => {
  const { fill, "on-fill": ink } = tokens.color[tokens.role.primary];
  const mix = (a, b, share) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * share + parseInt(b.slice(i, i + 2), 16) * (1 - share)).toString(16).padStart(2, "0")).join("");
  expect(contrast(mix(fill, ink, 0.76), ink)).toBeGreaterThanOrEqual(AA);
});

it.each(["alert", "primary"])("a field border in the %s colour is visible on paper and on black", (role) => {
  const { fill, mark } = tokens.color[tokens.role[role]];
  expect(contrast(mark, tokens.ground.paper)).toBeGreaterThanOrEqual(3);
  expect(contrast(fill, tokens.ground.black)).toBeGreaterThanOrEqual(3);
});

it("each topic has its own colour, and none uses the alert colour", () => {
  const hues = Object.values(tokens.topic);
  expect(new Set(hues).size).toBe(hues.length);
  expect(hues).not.toContain(tokens.role.alert);
});

it("every custom property that components.css reads exists", () => {
  const read = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");
  const css = read("components.css");
  const defined = new Set([...`${read("tokens.css")}${read("surfaces.css")}${css}`.matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
  const missing = [...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]).filter((name) => !defined.has(name));
  expect(missing).toEqual([]);
});

it("a Project can get every colour except the alert one", () => {
  expect([...projectColors].sort()).toEqual(Object.keys(tokens.color).filter((c) => c !== tokens.role.alert).sort());
});

it("every topic a component accepts has its colours in the tokens", async () => {
  const { topics } = await import("../src/index");
  const css = readFileSync(new URL("../src/tokens.css", import.meta.url), "utf8");
  expect([...css.matchAll(/data-topic="(\w+)"/g)].map((m) => m[1])).toEqual([...topics]);
});
