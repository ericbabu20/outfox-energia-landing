import { createTheme } from "@mui/material/styles";
import { defaultTheme, themeCss } from "./styles/tokens";

/** Viewport-height unit used by the hero type scale. */
export const fluidU = "max(0.468px, 100dvh / 1455)";
/** Slightly smaller unit used when the screen is tall and narrow. */
export const fluidF = "clamp(0.55px, 0.449px + 0.0284vw, 0.76px)";

export const glassSx = {
  bgcolor: "rgba(255, 255, 255, 0.02)",
  border: "1px solid rgba(255, 255, 255, 0.16)",
  backdropFilter: "blur(8px) brightness(1.15) saturate(0.8)",
  boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.42), inset 0 0 18px rgba(255, 255, 255, 0.04)",
};

/**
 * The landing page purple. The brand violet (#7100f1, the "o" in the logo) is too dark and flat to carry buttons on
 * the dark page, so buttons use a lighter-to-deeper gradient with a soft light edge and glow. White text keeps at least
 * 4.5:1 contrast across the whole gradient. The same values are in features/hero/hero.css (--purple-*).
 */
export const purpleFill = "linear-gradient(180deg, #8445ff 0%, #6a14e8 100%)";
export const purpleFillHover = "linear-gradient(180deg, #8d52ff 0%, #7020f0 100%)";
export const purpleFillPressed = "linear-gradient(180deg, #6a14e8 0%, #5a0fd0 100%)";
export const purpleEdge = "rgba(255, 255, 255, 0.22)";
const purpleGlow = "0 6px 18px -6px rgba(132, 69, 255, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.28)";
const purpleGlowHover = "0 8px 22px -6px rgba(132, 69, 255, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.34)";

/** A solid purple call-to-action button. */
export const purpleButtonSx = {
  color: "#fff",
  background: purpleFill,
  border: `1px solid ${purpleEdge}`,
  boxShadow: purpleGlow,
  transition: "box-shadow 200ms ease, filter 200ms ease",
  "&:hover": { background: purpleFillHover, boxShadow: purpleGlowHover },
  "&:active": { background: purpleFillPressed, boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.28)" },
};

/** The selected segment of a switch (usage level, ES / EN). */
export const purpleSelectedSx = {
  color: "#fff",
  background: purpleFill,
  boxShadow: "0 2px 10px -2px rgba(132, 69, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
  "&:hover": { background: purpleFillHover },
};

/** Development only: every placeholder (see src/lib/dev.jsx) gets a dashed orange outline, so none slips to production. */
const devPlaceholderCss = `
  [data-placeholder] {
    outline: 2px dashed #ff8a00 !important;
    outline-offset: 3px;
  }
`;

const globalCss = `
  @font-face {
    font-family: "DM Sans";
    src: url("/fonts/dm-sans-latin.woff2") format("woff2");
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "DM Sans";
    src: url("/fonts/dm-sans-italic-latin.woff2") format("woff2");
    font-weight: 700;
    font-style: italic;
    font-display: swap;
  }
  @font-face {
    font-family: "Inter";
    src: url("/fonts/inter-latin.woff2") format("woff2");
    font-weight: 300 560;
    font-style: normal;
    font-display: swap;
  }
  ${themeCss()}
  :root { --ox-font: "Inter Tight Variable", "Inter Tight", system-ui, sans-serif; }
  /* Everything on the home page below the hero uses Inter Tight (the hero keeps DM Sans). */
  .ox-page,
  .ox-page .MuiTypography-root,
  .ox-page .MuiButton-root,
  .ox-page input,
  .ox-page select,
  .ox-page button,
  .ox-page textarea {
    font-family: var(--ox-font);
  }
  .ox-statement-text {
    margin: 0 auto;
    text-align: center;
    font-weight: 400;
    font-size: clamp(20px, 2.8vw, 42px);
    line-height: 1.16;
    letter-spacing: -0.03em;
    padding: 0 20px;
    box-sizing: border-box;
  }
  @media (max-width: 820px) {
    .ox-statement-text { font-size: 23px; max-width: 15em; }
    .ox-statement-br { display: none; }
  }
  .ox-split-title { padding: 21vh 0 0 6.2vw; }
  @media (max-width: 820px) {
    .ox-split-title { padding: 16vh 20px 0 6vw; }
  }
  html { scroll-behavior: smooth; }
  ${import.meta.env?.DEV ? devPlaceholderCss : ""}
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }
  body {
    min-height: 100dvh;
    background-color: #15111e;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
    background-size: calc(64 * ${fluidU}) calc(64 * ${fluidU});
    background-position: center top;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  body[data-page="home"] {
    background-color: var(--ox-page-bg);
    background-image: none;
  }
  @media (prefers-reduced-motion: no-preference) {
    html.motion .rise,
    html.motion .line span,
    html.motion .lead,
    html.motion .hero-fox,
    html.motion .hero-logo,
    html.motion .hair {
      opacity: 0;
    }
    .hotspot-dot::after {
      animation: hotspot-ring 2.2s ease-out infinite;
    }
    .explain-text {
      animation: explain-in 320ms ease-out both;
    }
    html.motion .line span { transform: translateY(108%); }
  }
  @keyframes hotspot-ring {
    0% { opacity: 0.7; transform: scale(1); }
    70%, 100% { opacity: 0; transform: scale(1.9); }
  }
  @keyframes explain-in {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

/** MUI palettes for the two themes. The visual values live in src/styles/tokens.js; these keep MUI's own parts in tune. */
const palettes = {
  dark: {
    primary: { main: "#8445ff", light: "#a47bff", dark: "#6a14e8", contrastText: "#fff" },
    secondary: { main: "#9ff0ec" },
    background: { default: "#15111e", paper: "#17161c" },
    text: { primary: "#ffffff", secondary: "#b9b8bb" },
    divider: "rgba(255, 255, 255, 0.16)",
  },
  light: {
    primary: { main: "#0b1d3a", light: "#16305c", dark: "#07142a", contrastText: "#fff" },
    secondary: { main: "#3d5ce0" },
    background: { default: "#ffffff", paper: "#ffffff" },
    text: { primary: "#0b1d3a", secondary: "#4a5b78" },
    divider: "rgba(11, 29, 58, 0.12)",
  },
};

/** The MUI theme for "dark" or "light". The home page switches between them (src/styles/ThemeMode.jsx). */
export function createAppTheme(mode = defaultTheme) {
  return createTheme({
  palette: {
    mode,
    ...palettes[mode],
  },
  typography: {
    fontFamily: "Inter, sans-serif",
    h1: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 380,
      letterSpacing: "-0.045em",
      lineHeight: 1.05,
    },
    h2: {
      fontFamily: "Inter, sans-serif",
      fontWeight: 430,
      letterSpacing: "-0.02em",
      lineHeight: 1.22,
    },
    button: { textTransform: "none" },
  },
  shape: { borderRadius: 16 },
  breakpoints: {
    values: { xs: 0, sm: 768, md: 1025, lg: 1200, xl: 1536 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { textTransform: "none" },
      },
    },
    MuiCssBaseline: {
      styleOverrides: globalCss,
    },
  },
  });
}

export const theme = createAppTheme("dark");
