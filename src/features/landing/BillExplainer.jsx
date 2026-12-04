import { useId, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { pricingAssumptions, tariffs, typicalPowerKw, usageLevels, defaultUsage } from "../../config/tariffs";
import { fmt, formatMoney, formatNumber } from "../../lib/format";
import { estimateMonthly } from "../../lib/pricing";
import { Reveal, Section, cardSx, focusRing, headingFont } from "./ui";
import { tk } from "../../styles/tokens";

const paper = "#ffffff";
const ink = "#0b1d3a";
const inkMuted = "#4a5b78";

/** "Your bill, explained": a sample bill with tappable numbers, each explained in one sentence. */
export function BillExplainer({ copy, locale }) {
  const c = copy.bill;
  const [selected, setSelected] = useState("power");
  const panelId = useId();
  const kwh = usageLevels[defaultUsage].kwhPerMonth;
  const days = pricingAssumptions.billingDays;

  const amounts = useMemo(() => {
    const bill = estimateMonthly(tariffs[0], { kwP1: typicalPowerKw, kwP2: typicalPowerKw, kwhPerMonth: kwh }, pricingAssumptions);
    const cents = (value) => Math.round(value * 100);
    // Taxes = what is left, so the lines on the sample always add up to the total exactly.
    const taxes = (cents(bill.total) - cents(bill.power) - cents(bill.energy) - cents(bill.meterRental)) / 100;
    return { power: bill.power, energy: bill.energy, taxes, meter: bill.meterRental, total: bill.total };
  }, [kwh]);

  const vars = { kw: formatNumber(typicalPowerKw, locale), kwh: formatNumber(kwh, locale), days };
  const ids = ["power", "energy", "taxes", "meter", "total"];
  const selectedIndex = ids.indexOf(selected);

  return (
    <Section id="factura" title={c.title} lead={c.lead} tone="alt">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.15fr) minmax(0, 0.85fr)" },
          gap: { xs: "28px", md: "44px" },
          alignItems: "start",
        }}
      >
        <Reveal>
          <Box
            role="group"
            aria-label={c.sampleTag}
            sx={{
              bgcolor: paper,
              color: ink,
              borderRadius: "14px",
              p: { xs: "18px 14px", sm: "28px 28px 22px" },
              boxShadow: "0 24px 60px rgba(11, 29, 58, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.4) inset",
              position: "relative",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
              <Typography sx={{ m: 0, fontFamily: headingFont, fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em", color: "#2c47b8" }}>
                {c.brand}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  px: "10px",
                  py: "3px",
                  borderRadius: 999,
                  bgcolor: "#eaf1ff",
                  color: "#1d3a9e",
                  fontSize: 12.5,
                  fontWeight: 500,
                }}
              >
                {c.sampleTag}
              </Typography>
            </Box>
            <Box aria-hidden="true" sx={{ mt: "18px", display: "grid", gap: "8px" }}>
              <Box sx={{ height: 10, width: "42%", borderRadius: 6, bgcolor: "#dfe6f2" }} />
              <Box sx={{ height: 10, width: "58%", borderRadius: 6, bgcolor: "#dfe6f2" }} />
            </Box>
            <Typography sx={{ m: "16px 0 8px", color: inkMuted, fontSize: 14 }}>{fmt(c.period, vars)}</Typography>

            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: "2px" }}>
              {ids.map((id, index) => {
                const row = c.rows[id];
                const isSelected = id === selected;
                const isTotal = id === "total";
                const amount = formatMoney(amounts[id], locale);
                return (
                  <Box
                    component="li"
                    key={id}
                    sx={isTotal ? { mt: "8px", pt: "10px", borderTop: "2px dashed #c3cde0" } : undefined}
                  >
                    <Box
                      component="button"
                      type="button"
                      aria-pressed={isSelected}
                      aria-controls={panelId}
                      aria-label={`${fmt(c.hotspot, { n: index + 1, name: row.name })}. ${amount}`}
                      onClick={() => setSelected(id)}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "32px minmax(0, 1fr) auto",
                        alignItems: "center",
                        gap: { xs: "10px", sm: "14px" },
                        width: "100%",
                        minHeight: 56,
                        p: "8px 10px",
                        border: "1px solid",
                        borderColor: isSelected ? "#2c47b8" : "transparent",
                        borderRadius: "10px",
                        bgcolor: isSelected ? "#eaf1ff" : "transparent",
                        color: ink,
                        font: "inherit",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "background-color 160ms ease, border-color 160ms ease",
                        "&:hover": { bgcolor: isSelected ? "#eaf1ff" : "#eaf1ff" },
                        "&:focus-visible": { outline: "2px solid #2c47b8", outlineOffset: 2 },
                      }}
                    >
                      <Box
                        className="hotspot-dot"
                        aria-hidden="true"
                        sx={{
                          position: "relative",
                          width: 28,
                          height: 28,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: "50%",
                          bgcolor: "#2c47b8",
                          color: "#ffffff",
                          fontSize: 13,
                          fontWeight: 700,
                          // The ring that invites a tap; it stops once the line is selected.
                          "&::after": isSelected
                            ? undefined
                            : {
                                content: '""',
                                position: "absolute",
                                inset: -1,
                                borderRadius: "50%",
                                border: "1.5px solid #2c47b8",
                                opacity: 0,
                              },
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Box component="span" sx={{ display: "block", fontWeight: isTotal ? 700 : 600, fontSize: { xs: 15, sm: 16 }, lineHeight: 1.25 }}>
                          {row.name}
                        </Box>
                        <Box component="span" sx={{ display: "block", color: inkMuted, fontSize: 13.5, lineHeight: 1.3 }}>
                          {fmt(row.detail, vars)}
                        </Box>
                      </Box>
                      <Box
                        component="span"
                        sx={{
                          fontFamily: headingFont,
                          fontWeight: isTotal ? 700 : 500,
                          fontSize: isTotal ? 22 : 17,
                          fontVariantNumeric: "tabular-nums",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {amount}
                      </Box>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Reveal>

        <Reveal delay={120}>
          <Box
            id={panelId}
            aria-live="polite"
            sx={{ ...cardSx, display: "flex", flexDirection: "column", gap: "18px", position: { md: "sticky" }, top: { md: 96 } }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ m: 0, color: tk.accentText, fontSize: 14, fontWeight: 500 }}>
                  {c.explainLabel} · {selectedIndex + 1}/{ids.length}
                </Typography>
                <Typography
                  component="h3"
                  sx={{ m: 0, fontFamily: headingFont, fontWeight: 400, fontSize: "clamp(1.6rem, 1.3rem + 0.9vw, 2rem)", lineHeight: 1.1, letterSpacing: "-0.035em" }}
                >
                  {c.rows[selected].name}
                </Typography>
              </Box>
            </Box>
            <Typography
              key={selected}
              className="explain-text"
              sx={{ m: 0, color: tk.text, fontSize: { xs: 17, md: 18 }, lineHeight: 1.5 }}
            >
              {c.explain[selected]}
            </Typography>
            <Typography sx={{ m: 0, color: tk.textSubtle, fontSize: 14 }}>{c.hint}</Typography>
          </Box>
        </Reveal>
      </Box>
    </Section>
  );
}
