import { useState } from "react";
import Box from "@mui/material/Box";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { fmt } from "../format";
import { useSignup } from "../SignupContext";
import { colors } from "./fieldSx";

/**
 * A small "i" button that explains an unusual word in plain language.
 * Hover, focus, tap or Enter / Space opens it; Escape or tapping elsewhere closes it.
 * `tip` is a key of `copy.tips` (cups, power, periods, ...): { term, text }.
 */
export function InfoTip({ tip }) {
  const { copy } = useSignup();
  const [open, setOpen] = useState(false);
  const entry = copy.tips[tip];
  if (!entry) return null;

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box component="span" sx={{ display: "inline-flex", verticalAlign: "middle" }}>
        <Tooltip
          open={open}
          placement="top"
          arrow
          disableFocusListener
          disableHoverListener
          disableTouchListener
          slotProps={{
            popper: { sx: { zIndex: 1500 } },
            tooltip: {
              sx: {
                maxWidth: 300,
                p: "12px 14px",
                borderRadius: "14px",
                bgcolor: "#1d1530",
                border: `1px solid ${colors.lilac}`,
                boxShadow: "0 12px 32px -8px rgba(0, 0, 0, 0.6)",
              },
            },
            arrow: { sx: { color: "#1d1530", "&::before": { border: `1px solid ${colors.lilac}` } } },
          }}
          title={
            <Box>
              <Typography component="span" sx={{ display: "block", color: colors.mint, fontWeight: 600, fontSize: "0.875rem", mb: 0.5 }}>
                {entry.term}
              </Typography>
              <Typography component="span" sx={{ display: "block", color: "#fff", fontSize: "0.9375rem", lineHeight: 1.5 }}>
                {entry.text}
              </Typography>
            </Box>
          }
        >
          <Box
            component="button"
            type="button"
            aria-label={fmt(copy.tips.open, { term: entry.term })}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false);
            }}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onBlur={() => setOpen(false)}
            sx={{
              // 32px tap area around a 20px mark, pulled back so it does not push the label around.
              width: 32,
              height: 32,
              m: "-6px -4px -6px 2px",
              p: 0,
              display: "inline-grid",
              placeItems: "center",
              border: 0,
              bgcolor: "transparent",
              cursor: "pointer",
              borderRadius: "50%",
              "&:focus-visible": { outline: "2px solid #fff", outlineOffset: -2 },
            }}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: `1.5px solid ${colors.lilac}`,
                color: "#e6d2ff",
                display: "grid",
                placeItems: "center",
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "0.8125rem",
                lineHeight: 1,
                bgcolor: open ? "rgba(192, 132, 252, 0.25)" : "transparent",
              }}
            >
              i
            </Box>
          </Box>
        </Tooltip>
      </Box>
    </ClickAwayListener>
  );
}
