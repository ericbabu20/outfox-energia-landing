import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import { useSignup } from "../SignupContext";
import { ErrorSummary } from "./ErrorSummary";
import { FoxAvatar, FoxGuide } from "./FoxGuide";
import { bodySx, colors, headingSx, panelSx, primaryButtonSx, secondaryButtonSx } from "./fieldSx";

/**
 * One signup screen: the fox's line, heading, lead, error summary, content and
 * the Back / Continue buttons. Every step is mounted fresh, so on arrival the
 * heading takes keyboard focus (screen readers announce the new step) and the
 * page scrolls back to the top. The very first screen does not steal focus.
 *
 * `fox`: key of `copy.fox` for the fox's one friendly line. `celebrate`: the welcome screen.
 * `backHref`: when set, Back is a link (the first step goes back to the home page).
 */
export function StepShell({
  title,
  lead,
  form,
  fox,
  celebrate = false,
  onBack,
  backHref,
  onContinue,
  continueLabel,
  continueDisabled = false,
  busy = false,
  showBack = true,
  showContinue = true,
  children,
}) {
  const { copy, state, back } = useSignup();
  const headingRef = useRef(null);
  const line = fox ? copy.fox[fox] : null;

  useEffect(() => {
    if (state.navCount === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    headingRef.current?.focus({ preventScroll: true });
    // Runs once per mount: each step is a fresh mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = (event) => {
    event.preventDefault();
    if (!busy) onContinue?.();
  };

  return (
    <Box component="form" noValidate onSubmit={submit} sx={panelSx}>
      {line && <FoxGuide line={line} celebrate={celebrate} />}
      <Stack direction="row" sx={{ alignItems: "center", gap: 1.5, mb: lead || line ? 1.5 : 3 }}>
        {line && <FoxAvatar />}
        <Typography
          component="h1"
          ref={headingRef}
          tabIndex={-1}
          sx={{ ...headingSx, fontSize: { xs: "1.875rem", sm: "2.5rem" }, minWidth: 0, overflowWrap: "anywhere" }}
        >
          {title}
        </Typography>
      </Stack>
      {line && (
        <Typography sx={{ display: { xs: "block", sm: "none" }, m: 0, mb: 1.5, color: colors.mint, fontSize: "1rem", lineHeight: 1.45 }}>
          {line}
        </Typography>
      )}
      {lead && <Typography sx={{ ...bodySx, mb: 3, fontSize: "1.0625rem" }}>{lead}</Typography>}
      {!lead && line && <Box sx={{ mb: 1.5 }} />}
      {form && <ErrorSummary entries={form.summary} attempts={form.attempts} />}
      {children}
      {(showBack || showContinue) && (
        <Stack
          direction={{ xs: "column-reverse", sm: "row" }}
          sx={{ mt: 4, gap: 1.5, justifyContent: showBack ? "space-between" : "flex-end" }}
        >
          {showBack &&
            (backHref ? (
              <Button component={RouterLink} to={backHref} variant="outlined" sx={secondaryButtonSx}>
                {copy.nav.back}
              </Button>
            ) : (
              <Button type="button" variant="outlined" onClick={onBack ?? back} sx={secondaryButtonSx}>
                {copy.nav.back}
              </Button>
            ))}
          {showContinue && (
            <Button type="submit" variant="contained" disabled={continueDisabled} sx={primaryButtonSx}>
              {continueLabel ?? copy.nav.continue}
            </Button>
          )}
        </Stack>
      )}
    </Box>
  );
}
