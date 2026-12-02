import { Fragment } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { colors, innerCardSx, subheadingSx, textButtonSx } from "./fieldSx";
import { InfoTip } from "./InfoTip";

/** Small pieces shared by several steps. */

/** A highlighted note. `tone="warning"` is for things the customer must not miss. */
export function Note({ tone = "info", title, children, role }) {
  const accent = tone === "warning" ? colors.warning : colors.mint;
  return (
    <Box
      role={role}
      sx={{
        borderLeft: `3px solid ${accent}`,
        bgcolor: tone === "warning" ? "rgba(255, 217, 138, 0.08)" : "rgba(159, 240, 236, 0.07)",
        borderRadius: "0 12px 12px 0",
        p: "12px 16px",
        color: colors.text,
        fontSize: "0.9375rem",
        lineHeight: 1.5,
      }}
    >
      {title && (
        <Typography component="p" sx={{ m: 0, mb: 0.5, color: accent, fontWeight: 600, fontSize: "0.9375rem" }}>
          {title}
        </Typography>
      )}
      {children}
    </Box>
  );
}

/** A small rounded label, e.g. "Sin permanencia". */
export function Pill({ children, tone = "mint" }) {
  const accent = tone === "lilac" ? "#e6d2ff" : colors.mint;
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        minHeight: 28,
        px: "12px",
        borderRadius: 999,
        border: `1px solid ${accent}`,
        color: accent,
        fontSize: "0.8125rem",
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </Box>
  );
}

/** Label / value rows. `rows`: [[label, value, infoTipKey?], ...]. Rows with an empty value are skipped. */
export function DefinitionList({ rows }) {
  return (
    <Box
      component="dl"
      sx={{
        m: 0,
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "minmax(120px, 34%) minmax(0, 1fr)" },
        columnGap: 2,
        rowGap: { xs: 0, sm: 1 },
        "& dt": { color: colors.faint, fontSize: "0.9rem", lineHeight: 1.5 },
        "& dd": { m: 0, mb: { xs: 1.25, sm: 0 }, color: colors.text, lineHeight: 1.5, overflowWrap: "anywhere" },
      }}
    >
      {rows
        .filter(([, value]) => value !== null && value !== undefined && value !== "")
        .map(([label, value, info]) => (
          <Fragment key={label}>
            <dt>
              {label}
              {info && <InfoTip tip={info} />}
            </dt>
            <dd>{value}</dd>
          </Fragment>
        ))}
    </Box>
  );
}

/** A review card with a title and an "Editar" button. */
export function SummaryCard({ title, editLabel, editAriaLabel, onEdit, children }) {
  return (
    <Box component="section" sx={innerCardSx}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1, mb: 1.5 }}>
        <Typography component="h2" sx={subheadingSx}>
          {title}
        </Typography>
        <Button type="button" onClick={onEdit} aria-label={editAriaLabel} sx={textButtonSx}>
          {editLabel}
        </Button>
      </Stack>
      {children}
    </Box>
  );
}
