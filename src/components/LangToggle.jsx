import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { fluidU, glassSx, purpleSelectedSx } from "../theme";

const options = ["es", "en"];

/**
 * ES / EN switch.
 * tone "legal": legal pages. tone "home": purple selection. tone "scene": the home hero, where colours follow
 * the day / night CSS variables (--nav, --bar-h, --u) set in features/hero/hero.css.
 * `compact`: a smaller switch for the thin utility bar above the header.
 */
export function LangToggle({ locale, label, onSelect, tone = "legal", compact = false, className = "" }) {
  const scene = tone === "scene";
  return (
    <Box
      className={`lang pill glass rise ${className}`.trim()}
      role="group"
      aria-label={label}
      sx={{
        ...glassSx,
        ...(scene && {
          bgcolor: "var(--glass-bg, rgba(120, 132, 140, 0.34))",
          border: "1px solid var(--glass-border, rgba(255, 255, 255, 0.2))",
          boxShadow: "none",
          backdropFilter: "blur(14px)",
        }),
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        // 48px or more, so that after the 1px border and 1px padding the buttons keep their 44px touch height.
        boxSizing: "border-box",
        height: scene ? (compact ? "34px" : "var(--bar-h)") : `max(48px, calc(63 * ${fluidU}))`,
        p: "1px",
        gap: "2px",
        borderRadius: 999,
        ml: tone === "home" ? "auto" : 0,
        flex: "none",
      }}
    >
      {options.map((option) => {
        const selected = option === locale;
        const idle = scene ? "var(--nav)" : "#b9b8bb";
        const selectedSx =
          tone === "legal"
            ? { color: "#fff", bgcolor: "rgba(255, 255, 255, 0.08)", "&:hover": { bgcolor: "rgba(255, 255, 255, 0.08)" } }
            : purpleSelectedSx;
        return (
          <Button
            key={option}
            className="lang-btn"
            type="button"
            aria-pressed={selected}
            disableRipple
            onClick={() => {
              if (!selected) onSelect(option);
            }}
            sx={{
              minWidth: compact ? 40 : 52,
              minHeight: 0,
              height: "100%",
              px: compact ? "10px" : "14px",
              borderRadius: 999,
              fontSize: scene ? (compact ? "13px" : "max(13px, calc(15 * var(--u)))") : `calc(18 * ${fluidU})`,
              fontWeight: 500,
              ...(selected ? selectedSx : { color: idle, bgcolor: "transparent", "&:hover": { bgcolor: "rgba(255, 255, 255, 0.14)" } }),
              "&:focus-visible": scene ? { outline: "2px solid var(--ink)", outlineOffset: 2 } : undefined,
            }}
          >
            {option.toUpperCase()}
          </Button>
        );
      })}
    </Box>
  );
}
