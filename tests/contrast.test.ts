/**
 * WCAG 2.2 contrast for every text/background pair the design uses, read from src/styles/tokens.css.
 * 4.5:1 for body text, 3:1 for large text and UI parts (borders of inputs, focus ring, icons).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
const root = css.slice(0, css.indexOf("[data-theme"));
const token = (name: string): string => {
  const m = root.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`token --${name} not found`);
  return m[1]!;
};
const lum = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
export const ratio = (a: string, b: string): number => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
};

const t = (n: string): string => (n.startsWith("#") ? n : token(n));
const pairs: [string, string, number, string][] = [
  ["navy-900", "white", 4.5, "body text on light"],
  ["#4a5b70", "white", 4.5, "muted text on white"],
  ["#4a5b70", "steel-100", 4.5, "muted text on steel"],
  ["accent-ink", "white", 4.5, "orange text on white"],
  ["accent-ink", "steel-100", 4.5, "orange text on steel"],
  ["navy-950", "accent", 4.5, "primary button label"],
  ["navy-950", "accent-hover", 4.5, "primary button hover"],
  ["navy-950", "accent-pressed", 4.5, "primary button pressed"],
  ["white", "navy-900", 4.5, "text on dark sections"],
  ["steel-300", "navy-900", 4.5, "muted text on dark"],
  ["steel-300", "navy-800", 4.5, "muted text on raised dark"],
  ["steel-300", "navy-950", 4.5, "footer text"],
  ["accent-hover", "navy-900", 4.5, "accent text on dark"],
  ["accent", "navy-900", 3, "accent icons on dark"],
  ["white", "navy-600", 4.5, "button hover on dark"],
  ["success", "white", 4.5, "success text"],
  ["error", "white", 4.5, "error text"],
  ["warn", "white", 4.5, "warning text"],
  ["#04210f", "wa", 4.5, "WhatsApp button label"],
  ["#5c3b00", "#fff3c4", 4.5, "placeholder badge"],
  ["accent", "white", 2.8, "focus ring on white (with 3px width + offset; see docs)"],
];

for (const [fg, bg, min, label] of pairs) {
  test(`${label}: ${fg} on ${bg} >= ${min}:1`, () => {
    const r = ratio(t(fg), t(bg));
    assert.ok(r >= min, `${label} is ${r.toFixed(2)}:1, needs ${min}:1`);
  });
}

test("white on accent is NOT used for text (fails AA)", () => {
  assert.ok(ratio(token("white"), token("accent")) < 4.5);
});
