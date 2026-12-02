import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link as RouterLink } from "react-router";
import { homeHref } from "../../../lib/routes.js";
import { primaryButtonSx, secondaryButtonSx } from "../components/fieldSx";
import { StepShell } from "../components/StepShell";
import { useSignup } from "../SignupContext";

/** Shown when the customer chooses to keep their bono social: a polite way out. Nothing was saved. */
export function ExitStep() {
  const { copy, locale, set } = useSignup();
  const c = copy.exit;

  return (
    <StepShell title={c.title} lead={c.text} fox="exit" showBack={false} showContinue={false}>
      <Stack direction={{ xs: "column", sm: "row" }} sx={{ gap: 1.5 }}>
        <Button type="button" variant="contained" onClick={() => set("exited", false)} sx={primaryButtonSx}>
          {c.back}
        </Button>
        <Button component={RouterLink} to={homeHref(locale)} variant="outlined" sx={secondaryButtonSx}>
          {c.leave}
        </Button>
      </Stack>
    </StepShell>
  );
}
