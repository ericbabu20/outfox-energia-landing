import { useRef } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ph } from "../../lib/dev";
import { radius, tk } from "../../styles/tokens";
import { headingFont, outlinePillSx, selectedSegmentSx, cardSx, focusRing } from "./ui";

/** Which supplies we offer. Luz is live; gas and solar are "Próximamente". PLACEHOLDER: commercial to confirm. */
export const supplyTabs = [
  { id: "power", live: true },
  { id: "gas", live: false },
  { id: "solar", live: false },
];

/**
 * Tabs: Luz | Gas | Solar. Gas and solar can be opened (so people can read why they are not there yet) and say
 * "Próximamente". Follows the WAI-ARIA tabs pattern: arrow keys move between tabs, Home / End jump to the ends.
 * The live content (the tariff cards) is passed as `children` for the "power" tab.
 */
export function TariffTabs({ copy, tab, onChange, children }) {
  const c = copy.tariffs;
  const refs = useRef({});

  const move = (event, index) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: supplyTabs.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + supplyTabs.length) % supplyTabs.length;
    const id = supplyTabs[next].id;
    onChange(id);
    refs.current[id]?.focus();
  };

  return (
    <Box>
      <Box
        role="tablist"
        aria-label={c.tabsLabel}
        sx={{
          display: "inline-flex",
          maxWidth: "100%",
          p: "3px",
          gap: "3px",
          mb: { xs: "20px", md: "28px" },
          borderRadius: radius.pill,
          bgcolor: tk.controlBg,
          border: `1px solid ${tk.controlBorder}`,
        }}
      >
        {supplyTabs.map((item, index) => {
          const selected = item.id === tab;
          return (
            <Button
              key={item.id}
              ref={(node) => {
                refs.current[item.id] = node;
              }}
              type="button"
              role="tab"
              id={`supply-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`supply-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disableRipple
              onClick={() => onChange(item.id)}
              onKeyDown={(event) => move(event, index)}
              sx={{
                minHeight: 44,
                minWidth: { xs: 76, sm: 112 },
                px: { xs: "12px", sm: "20px" },
                borderRadius: radius.pill,
                fontSize: 16,
                fontWeight: 500,
                gap: "8px",
                flexWrap: "nowrap",
                whiteSpace: "nowrap",
                transition: "background-color 160ms ease, color 160ms ease",
                ...(selected
                  ? selectedSegmentSx
                  : { color: tk.controlText, bgcolor: "transparent", "&:hover": { bgcolor: tk.controlHoverBg, color: tk.text } }),
                "&:focus-visible": focusRing,
              }}
            >
              {c.tabs[item.id]}
              {!item.live && (
                <Box
                  component="span"
                  {...ph(`${item.id} tab: keep "Próximamente" only if ${item.id} will not be offered at launch`)}
                  sx={{
                    px: "8px",
                    py: "1px",
                    borderRadius: radius.pill,
                    fontSize: 12,
                    fontWeight: 600,
                    bgcolor: selected ? "rgba(255, 255, 255, 0.24)" : tk.chipBg,
                    color: selected ? tk.primaryText : tk.chipText,
                  }}
                >
                  {c.tabSoon}
                </Box>
              )}
            </Button>
          );
        })}
      </Box>

      {supplyTabs.map((item) => (
        <Box key={item.id} role="tabpanel" id={`supply-panel-${item.id}`} aria-labelledby={`supply-tab-${item.id}`} hidden={item.id !== tab} tabIndex={0} sx={{ outline: "none", "&:focus-visible": focusRing }}>
          {item.id === tab && (item.live ? children : <ComingSoon id={item.id} c={c} onBack={() => onChange("power")} />)}
        </Box>
      ))}
    </Box>
  );
}

function ComingSoon({ id, c, onBack }) {
  const text = c.comingSoon[id];
  return (
    <Box sx={{ ...cardSx, maxWidth: 640, display: "grid", gap: "12px", justifyItems: "start" }}>
      <Typography
        component="h3"
        sx={{ m: 0, fontFamily: headingFont, fontWeight: 400, fontSize: "clamp(1.5rem, 1.25rem + 0.8vw, 1.875rem)", letterSpacing: "-0.035em", lineHeight: 1.12 }}
      >
        {text.title}
      </Typography>
      <Typography sx={{ m: 0, color: tk.textSoft, fontSize: 16, lineHeight: 1.5 }}>{text.text}</Typography>
      <Button type="button" onClick={onBack} sx={{ ...outlinePillSx, minHeight: 44, px: "22px", mt: "6px" }}>
        {c.comingSoonBack}
      </Button>
    </Box>
  );
}
