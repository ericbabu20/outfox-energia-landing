/**
 * DESIGN TOKENS. The one file that decides how the home page looks BELOW the hero.
 *
 * Two themes share the same keys:
 *   light - white page, navy ink, sky-cyan glow, periwinkle accent, navy panels (the default).
 *   dark  - the same design on a navy page.
 * (The hero keeps its own night / morning photograph in features/hero/hero.css.)
 *
 * Every key becomes a CSS variable named --ox-<kebab-case> (textMuted -> --ox-text-muted) on <html data-theme="...">,
 * and `tk.textMuted` is the matching "var(--ox-text-muted)" string to use in `sx`. Do not write colours in components.
 *
 * To change the theme people get by default, change `defaultTheme`. Anyone can try the other one with ?theme=light
 * or ?theme=dark on the home page. Legal pages and the signup prototype are always dark.
 */

/** "dark" or "light". The new look is a white page, so: light. */
export const defaultTheme = "light";

/** Brand colours of the new look. */
export const brand = {
  ink: "#0b1d3a",
  inkSoft: "#1d2f4f",
  accent: "#5b7cf0",
  dot: "#2fe0d0",
  panel: "#0e1f3d",
};

/** Colours of the bowl-shaped glow drawn behind the page (BowlGlow.jsx): outside, rim, core. One set per theme. */
export const glowColours = {
  light: { outside: "#ffffff", rim: "#d2daff", core: "#8fd5f1" },
  dark: { outside: "#0b1d3a", rim: "#17356b", core: "#1f6a93" },
};

/** Colours of the letters while they appear on scroll (RevealText.jsx): invisible, blue, then the final colour. */
export const revealColours = {
  light: { ghost: [255, 255, 255], mid: [63, 124, 255], final: [11, 29, 58], accent: [91, 124, 240] },
  dark: { ghost: [92, 111, 146], mid: [143, 230, 244], final: [255, 255, 255], accent: [143, 230, 244] },
  /** On the navy split panel, in both themes. */
  panel: { ghost: [92, 111, 146], mid: [143, 230, 244], final: [255, 255, 255], accent: [143, 230, 244] },
};

/** Shapes and spacing shared by both themes. */
export const radius = {
  pill: "999px",
  card: "20px",
  control: "14px",
  small: "10px",
};

export const space = {
  /** Vertical padding of a page section: [phone, desktop]. */
  section: ["56px", "88px"],
  /** Gap between cards: [phone, desktop]. */
  gap: ["16px", "22px"],
  /** Side padding of the page frame. */
  gutter: "clamp(20px, 5.7vw, 82px)",
};

export const themes = {
  light: {
    // Surfaces
    pageBg: "#ffffff",
    sheetBg: "#ffffff",
    sectionAltBg: "#f3f7fd",
    surface: "#ffffff",
    surfaceOpen: "#f3f7fd",
    surfaceBorder: "rgba(11, 29, 58, 0.1)",
    surfaceShadow: "0 1px 0 rgba(11, 29, 58, 0.04), 0 10px 30px -18px rgba(11, 29, 58, 0.25)",
    surfaceBlur: "none",
    divider: "rgba(11, 29, 58, 0.12)",
    // Text
    text: "#0b1d3a",
    textHeading: "#0b1d3a",
    textSoft: "#1d2f4f",
    textMuted: "#4a5b78",
    textSubtle: "#52617d",
    accentText: "#2c47b8",
    accentLilac: "#2c47b8",
    /** Highlighted word in a big heading (large text only: 3:1 is enough). */
    accentHeading: "#5b7cf0",
    // Small highlights (icons, chips)
    accentFill: "#eaf1ff",
    accentBorder: "#c5d3fb",
    iconStroke: "#3d5ce0",
    iconTick: "#3d5ce0",
    iconHole: "#ffffff",
    chipBg: "#e3f6fa",
    chipBorder: "#9bdcee",
    chipText: "#0b4a60",
    // Segmented controls, inputs
    controlBg: "#ffffff",
    controlBorder: "rgba(11, 29, 58, 0.22)",
    controlText: "#4a5b78",
    controlHoverBg: "rgba(91, 124, 240, 0.1)",
    inputBg: "#ffffff",
    inputBorder: "#6b7d99",
    // Buttons: solid navy (with the cyan dot that turns into an arrow), and navy outline
    primaryBg: "#0b1d3a",
    primaryBgHover: "#16305c",
    primaryBgPressed: "#07142a",
    primaryText: "#ffffff",
    primaryBorder: "#0b1d3a",
    primaryShadow: "none",
    primaryShadowHover: "0 10px 24px -14px rgba(11, 29, 58, 0.6)",
    outlineBorder: "#0b1d3a",
    outlineText: "#0b1d3a",
    outlineHoverBg: "rgba(11, 29, 58, 0.06)",
    disabledBg: "#eef2f8",
    disabledBorder: "#c3cde0",
    disabledText: "#4a5b78",
    dot: "#2fe0d0",
    // Navy panels (the split section, reviews, final call to action, footer) and the reply bubble
    panelBg: "#0e1f3d",
    panelText: "#ffffff",
    panelMuted: "#c3cee4",
    panelLine: "rgba(255, 255, 255, 0.12)",
    panelAccent: "#8fe6f4",
    panelButtonBg: "#ffffff",
    panelButtonText: "#0b1d3a",
    bubbleBg: "#e3f6fa",
    bubbleBorder: "#9bdcee",
    // Pop-up panels
    popoverBg: "#ffffff",
    popoverShadow: "0 24px 60px rgba(11, 29, 58, 0.28)",
    // Decoration and focus
    ring: "rgba(91, 124, 240, 0.08)",
    focus: "#2f4fd0",
    // Header once the page has scrolled
    headerBg: "rgba(255, 255, 255, 0.92)",
    headerBorder: "rgba(11, 29, 58, 0.1)",
    headerInk: "#0b1d3a",
    headerNav: "#1d2f4f",
    menuBg: "rgba(255, 255, 255, 0.98)",
    // Warning boxes
    noteBg: "#eaf1ff",
    noteBorder: "#c5d3fb",
  },

  dark: {
    pageBg: "#0b1d3a",
    sheetBg: "#0b1d3a",
    sectionAltBg: "#0e2347",
    surface: "rgba(255, 255, 255, 0.06)",
    surfaceOpen: "rgba(255, 255, 255, 0.1)",
    surfaceBorder: "rgba(255, 255, 255, 0.14)",
    surfaceShadow: "none",
    surfaceBlur: "none",
    divider: "rgba(255, 255, 255, 0.14)",
    text: "#ffffff",
    textHeading: "#ffffff",
    textSoft: "#e2e8f5",
    textMuted: "#c3cee4",
    textSubtle: "#b4c1db",
    accentText: "#8fe6f4",
    accentLilac: "#c9d6ff",
    accentHeading: "#8fe6f4",
    accentFill: "rgba(143, 230, 244, 0.1)",
    accentBorder: "rgba(143, 230, 244, 0.35)",
    iconStroke: "#8fe6f4",
    iconTick: "#8fe6f4",
    iconHole: "#0b1d3a",
    chipBg: "rgba(143, 230, 244, 0.12)",
    chipBorder: "rgba(143, 230, 244, 0.45)",
    chipText: "#bff3fb",
    controlBg: "rgba(255, 255, 255, 0.07)",
    controlBorder: "rgba(255, 255, 255, 0.22)",
    controlText: "#c3cee4",
    controlHoverBg: "rgba(255, 255, 255, 0.12)",
    inputBg: "rgba(255, 255, 255, 0.08)",
    inputBorder: "rgba(255, 255, 255, 0.5)",
    primaryBg: "#ffffff",
    primaryBgHover: "#e3f6fa",
    primaryBgPressed: "#c9e9f1",
    primaryText: "#0b1d3a",
    primaryBorder: "#ffffff",
    primaryShadow: "none",
    primaryShadowHover: "0 10px 24px -14px rgba(143, 230, 244, 0.5)",
    outlineBorder: "rgba(255, 255, 255, 0.6)",
    outlineText: "#ffffff",
    outlineHoverBg: "rgba(255, 255, 255, 0.1)",
    disabledBg: "rgba(255, 255, 255, 0.06)",
    disabledBorder: "rgba(255, 255, 255, 0.28)",
    disabledText: "#d3dcee",
    dot: "#2fe0d0",
    panelBg: "#071428",
    panelText: "#ffffff",
    panelMuted: "#c3cee4",
    panelLine: "rgba(255, 255, 255, 0.12)",
    panelAccent: "#8fe6f4",
    panelButtonBg: "#ffffff",
    panelButtonText: "#0b1d3a",
    bubbleBg: "rgba(143, 230, 244, 0.12)",
    bubbleBorder: "rgba(143, 230, 244, 0.45)",
    popoverBg: "#12284d",
    popoverShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
    ring: "rgba(143, 230, 244, 0.06)",
    focus: "#ffffff",
    headerBg: "rgba(11, 29, 58, 0.7)",
    headerBorder: "rgba(255, 255, 255, 0.14)",
    headerInk: "#ffffff",
    headerNav: "#eef1f6",
    menuBg: "rgba(11, 29, 58, 0.96)",
    noteBg: "rgba(143, 230, 244, 0.12)",
    noteBorder: "rgba(143, 230, 244, 0.45)",
  },
};

/**
 * Pairs that must keep enough contrast. Checked by tokens.test.js.
 * Each pair is [text colour key, background key, minimum ratio]. The minimum is 4.5:1 (WCAG AA for normal text)
 * unless a third value says otherwise (3:1 for large headings). Backgrounds that are see-through are laid over `sheetBg`.
 */
export const contrastPairs = [
  ["text", "sheetBg"],
  ["textHeading", "sheetBg"],
  ["textSoft", "surface"],
  ["textMuted", "surface"],
  ["textMuted", "sheetBg"],
  ["textMuted", "sectionAltBg"],
  ["textSubtle", "surface"],
  ["accentText", "surface"],
  ["accentLilac", "surface"],
  ["accentHeading", "sheetBg", 3],
  ["accentHeading", "sectionAltBg", 3],
  ["chipText", "chipBg"],
  ["controlText", "controlBg"],
  ["primaryText", "primaryBg"],
  ["outlineText", "sectionAltBg"],
  ["panelText", "panelBg"],
  ["panelMuted", "panelBg"],
  ["panelAccent", "panelBg"],
  ["panelButtonText", "panelButtonBg"],
  ["text", "popoverBg"],
  ["textMuted", "popoverBg"],
  ["disabledText", "disabledBg"],
  ["headerInk", "headerBg"],
  ["headerNav", "headerBg"],
];

const kebab = (key) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** { textMuted: "var(--ox-text-muted)", ... }: use these in `sx`. */
export const tk = Object.fromEntries(Object.keys(themes.light).map((key) => [key, `var(--ox-${kebab(key)})`]));

/** The CSS for both themes. Light is also the fallback when <html> has no data-theme. */
export function themeCss() {
  const block = (selector, values, scheme) =>
    `${selector} {\n  color-scheme: ${scheme};\n${Object.entries(values)
      .map(([key, value]) => `  --ox-${kebab(key)}: ${value};`)
      .join("\n")}\n  --ox-radius-pill: ${radius.pill};\n  --ox-radius-card: ${radius.card};\n  --ox-radius-control: ${radius.control};\n  --ox-radius-small: ${radius.small};\n}`;
  return `${block(':root, :root[data-theme="light"]', themes.light, "light")}\n${block(':root[data-theme="dark"]', themes.dark, "dark")}`;
}
