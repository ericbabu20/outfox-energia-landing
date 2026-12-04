import assert from "node:assert/strict";
import { test } from "node:test";
import { contrastPairs, defaultTheme, themeCss, themes, tk } from "./tokens.js";

const colourPattern = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g;

function parseColour(text) {
  if (text.startsWith("#")) {
    let hex = text.slice(1);
    if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
    const n = (i) => parseInt(hex.slice(i, i + 2), 16);
    return { r: n(0), g: n(2), b: n(4), a: hex.length === 8 ? n(6) / 255 : 1 };
  }
  const [r, g, b, a = 1] = text.match(/[\d.]+/g).map(Number);
  return { r, g, b, a };
}

/** Every colour written in a value (a gradient has two). */
const coloursIn = (value) => (value.match(colourPattern) ?? []).map(parseColour);

const over = (top, below) => ({
  r: top.r * top.a + below.r * (1 - top.a),
  g: top.g * top.a + below.g * (1 - top.a),
  b: top.b * top.a + below.b * (1 - top.a),
  a: 1,
});

const channel = (v) => {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = ({ r, g, b }) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test("the default theme exists", () => {
  assert.ok(themes[defaultTheme], `defaultTheme "${defaultTheme}" is not a theme`);
});

test("dark and light define exactly the same tokens", () => {
  assert.deepEqual(Object.keys(themes.light).sort(), Object.keys(themes.dark).sort());
});

test("tk has a CSS variable for every token, and the CSS defines it", () => {
  const css = themeCss();
  for (const [key, ref] of Object.entries(tk)) {
    const name = ref.slice(4, -1);
    assert.ok(css.includes(`${name}:`), `${key} (${name}) is missing from the generated CSS`);
  }
  assert.ok(css.includes(':root[data-theme="light"]'));
});

for (const [name, theme] of Object.entries(themes)) {
  test(`${name}: text pairs reach 4.5:1 contrast (AA)`, () => {
    const page = over(coloursIn(theme.pageBg)[0], { r: 0, g: 0, b: 0, a: 1 });
    const sheet = over(coloursIn(theme.sheetBg)[0], page);
    const failures = [];
    for (const [fgKey, bgKey, minimum = 4.5] of contrastPairs) {
      const fg = coloursIn(theme[fgKey])[0];
      for (const bgColour of coloursIn(theme[bgKey])) {
        const bg = over(bgColour, sheet);
        const flatFg = over(fg, bg);
        const value = ratio(flatFg, bg);
        if (value < minimum) failures.push(`${fgKey} on ${bgKey}: ${value.toFixed(2)} (needs ${minimum})`);
      }
    }
    assert.deepEqual(failures, []);
  });
}
