import { glassSx, purpleButtonSx, purpleSelectedSx } from "../../../theme";

/**
 * Shared look for the signup screens. Built on the site's existing tokens:
 * the purple #7100f1, the mint #9ff0ec / #bdf7ee, the lilac #c084fc and the
 * glass card from theme.js. Panels are darker than the home page's glass so
 * text keeps AA contrast over the village background.
 */

export const colors = {
  text: "#ffffff",
  muted: "#d3d3d7",
  faint: "#b9b8bb",
  purple: "#7100f1",
  lilac: "#c084fc",
  mint: "#bdf7ee",
  error: "#ffb3b3",
  warning: "#ffd98a",
  border: "rgba(255, 255, 255, 0.5)",
  hairline: "rgba(255, 255, 255, 0.16)",
};

export const panelSx = {
  ...glassSx,
  bgcolor: "rgba(18, 12, 28, 0.84)",
  backdropFilter: "blur(14px)",
  borderRadius: "24px",
  p: { xs: "20px", sm: "32px" },
};

export const innerCardSx = {
  ...glassSx,
  bgcolor: "rgba(255, 255, 255, 0.05)",
  borderRadius: "18px",
  p: { xs: "16px", sm: "20px" },
};

export const headingSx = {
  m: 0,
  fontFamily: '"DM Sans", sans-serif',
  fontWeight: 380,
  letterSpacing: "-0.035em",
  lineHeight: 1.1,
  color: colors.text,
  "&:focus": { outline: "none" },
  "&:focus-visible": { outline: `2px solid ${colors.lilac}`, outlineOffset: "6px", borderRadius: "6px" },
};

export const subheadingSx = {
  m: 0,
  fontFamily: "Inter, sans-serif",
  fontWeight: 500,
  fontSize: "1.125rem",
  letterSpacing: "-0.01em",
  lineHeight: 1.3,
  color: colors.text,
};

export const bodySx = { m: 0, color: colors.muted, fontSize: "1rem", lineHeight: 1.55 };

export const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: colors.text,
    bgcolor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 999,
    minHeight: 52,
    // Fully rounded ends: a little more room inside so the text and the floating label clear the curve.
    "& .MuiOutlinedInput-input": { px: "22px" },
    "& .MuiOutlinedInput-notchedOutline": { px: "16px" },
    "& fieldset": { borderColor: colors.border },
    "&:hover fieldset": { borderColor: "#fff" },
    "&.Mui-focused fieldset": { borderColor: colors.lilac, borderWidth: 2 },
    "&.Mui-error fieldset": { borderColor: colors.error },
  },
  "& .MuiInputLabel-root": {
    left: 8,
    color: colors.muted,
    "&.Mui-focused": { color: "#e6d2ff" },
    "&.Mui-error": { color: colors.error },
  },
  "& .MuiFormHelperText-root": {
    ml: 0,
    mx: 0,
    color: colors.muted,
    fontSize: "0.875rem",
    lineHeight: 1.4,
    "&.Mui-error": { color: colors.error },
  },
  "& .MuiSelect-icon": { color: colors.text },
};

export const legendSx = {
  color: colors.text,
  fontSize: "1rem",
  fontWeight: 500,
  mb: 1,
  "&.Mui-focused": { color: colors.text },
  "&.Mui-error": { color: colors.error },
};

export const choiceSx = {
  color: colors.muted,
  p: "11px",
  "&.Mui-checked": { color: colors.lilac },
  "&.Mui-focusVisible": { outline: `2px solid ${colors.lilac}`, outlineOffset: 1 },
};

export const choiceLabelSx = {
  alignItems: "flex-start",
  m: 0,
  mr: 2,
  "& .MuiFormControlLabel-label": { color: colors.text, fontSize: "1rem", lineHeight: 1.45, pt: "9px" },
  "&.Mui-disabled .MuiFormControlLabel-label": { color: colors.faint },
};

export const primaryButtonSx = {
  ...purpleButtonSx,
  minHeight: 48,
  px: 3.5,
  borderRadius: 999,
  fontSize: "1rem",
  fontWeight: 500,
  textTransform: "none",
  "&.Mui-focusVisible": { outline: "2px solid #fff", outlineOffset: 2 },
  "&.Mui-disabled": {
    color: "rgba(255,255,255,0.62)",
    background: "rgba(113, 0, 241, 0.4)",
    boxShadow: "none",
    border: "1px solid rgba(255,255,255,0.12)",
  },
};

/** The selected state of a segmented choice (usage level), same purple as the landing page. */
export const selectedChoiceSx = purpleSelectedSx;

export const secondaryButtonSx = {
  minHeight: 48,
  px: 3,
  borderRadius: 999,
  fontSize: "1rem",
  fontWeight: 500,
  color: colors.text,
  borderColor: colors.border,
  "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.08)" },
  "&.Mui-focusVisible": { outline: "2px solid #fff", outlineOffset: 2 },
};

export const textButtonSx = {
  minHeight: 44,
  px: 1.5,
  borderRadius: 999,
  fontSize: "0.9375rem",
  fontWeight: 500,
  color: "#e6d2ff",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
  "&:hover": { bgcolor: "rgba(255,255,255,0.08)", textDecoration: "underline" },
  "&.Mui-focusVisible": { outline: "2px solid #fff", outlineOffset: 1 },
};

export const linkSx = {
  color: "#e6d2ff",
  textDecoration: "underline",
  textUnderlineOffset: "0.15em",
  "&:focus-visible": { outline: `2px solid ${colors.lilac}`, outlineOffset: 2, borderRadius: "4px" },
};
