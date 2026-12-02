import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { fmt } from "../format";
import { signupConfig } from "../../../config/signup.js";
import { useSignup } from "../SignupContext";
import { colors, linkSx } from "./fieldSx";
import { focusField } from "./Fields";

/**
 * Lists everything that needs fixing, at the top of the step.
 * `entries` is [[fieldId, errorCode], ...]. Focus moves here each time
 * Continue is pressed with errors, so screen readers read it out.
 */
export function ErrorSummary({ entries, attempts }) {
  const { copy } = useSignup();
  const ref = useRef(null);
  const hasErrors = entries.length > 0;

  useEffect(() => {
    if (attempts > 0 && hasErrors) ref.current?.focus();
    // Only when Continue is pressed, not while the customer fixes things.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempts]);

  if (!hasErrors) return null;

  const vars = { ...signupConfig.powerRangeKw, size: signupConfig.billMaxSizeMb };
  const title = entries.length === 1 ? copy.errorSummary.one : fmt(copy.errorSummary.many, { count: entries.length });

  return (
    <Box
      ref={ref}
      role="alert"
      tabIndex={-1}
      sx={{
        mb: 3,
        p: "16px 20px",
        borderRadius: "16px",
        border: `2px solid ${colors.error}`,
        bgcolor: "rgba(255, 179, 179, 0.08)",
        "&:focus": { outline: "none" },
        "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 3 },
      }}
    >
      <Typography component="h2" sx={{ m: 0, mb: 1, color: colors.error, fontSize: "1.0625rem", fontWeight: 600 }}>
        {title}
      </Typography>
      <Box component="ul" sx={{ m: 0, pl: "1.25rem", color: colors.text, lineHeight: 1.5 }}>
        {entries.map(([id, code]) => (
          <li key={id}>
            <Box
              component="button"
              type="button"
              onClick={() => focusField(id)}
              sx={{
                ...linkSx,
                // Block, so the bullet lines up with the first line when the message wraps.
                display: "block",
                p: 0,
                border: 0,
                bgcolor: "transparent",
                font: "inherit",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              {copy.fields[id] ? `${copy.fields[id]}: ` : ""}
              {fmt(copy.errors[code] ?? code, vars)}
            </Box>
          </li>
        ))}
      </Box>
    </Box>
  );
}
