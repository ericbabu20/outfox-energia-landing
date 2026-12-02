import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import { homeHref } from "../../../lib/routes.js";
import { Note, Pill } from "../components/Bits";
import { bodySx, colors, innerCardSx, primaryButtonSx, secondaryButtonSx, subheadingSx } from "../components/fieldSx";
import { StepShell } from "../components/StepShell";
import { fmt } from "../format";
import { useSignup } from "../SignupContext";

/** The welcome screen: the fox celebrates, a (fake) contract number and the switch tracker. */
export function WelcomeStep() {
  const { copy, locale, state, reset } = useSignup();
  const c = copy.confirmation;
  const statuses = ["done", "now", "next", "next"];
  const statusLabel = { done: c.statusDone, now: c.statusNow, next: c.statusNext };

  return (
    <StepShell
      title={fmt(c.title, { name: state.details.name.trim() })}
      lead={c.lead}
      fox="welcome"
      celebrate
      showBack={false}
      showContinue={false}
    >
      <Stack sx={{ gap: 3 }}>
        <Note tone="warning">{c.prototype}</Note>

        <Box sx={innerCardSx}>
          <Typography sx={{ m: 0, color: colors.faint, fontSize: "0.875rem" }}>{c.contractLabel}</Typography>
          <Typography
            sx={{ m: 0, mt: 0.25, color: colors.text, fontFamily: '"DM Sans", sans-serif', fontSize: { xs: "1.375rem", sm: "1.75rem" }, letterSpacing: "0.02em", fontWeight: 500 }}
          >
            {state.contractNumber}
          </Typography>
          <Typography sx={{ ...bodySx, mt: 0.5, fontSize: "0.875rem" }}>{c.contractNote}</Typography>
        </Box>

        <Box component="section" aria-labelledby="timeline-title">
          <Typography id="timeline-title" component="h2" sx={{ ...subheadingSx, fontSize: "1.375rem", mb: 2 }}>
            {c.timelineTitle}
          </Typography>
          <Box component="ol" sx={{ m: 0, p: 0, listStyle: "none" }}>
            {c.timeline.map((item, index) => {
              const status = statuses[index];
              const last = index === c.timeline.length - 1;
              return (
                <Box
                  component="li"
                  key={item.title}
                  aria-current={status === "now" ? "step" : undefined}
                  sx={{ position: "relative", display: "flex", gap: 2, pb: last ? 0 : 3 }}
                >
                  {!last && (
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        left: 13,
                        top: 28,
                        bottom: 0,
                        width: 2,
                        bgcolor: status === "done" ? colors.mint : "rgba(255, 255, 255, 0.24)",
                      }}
                    />
                  )}
                  <Box
                    aria-hidden="true"
                    sx={{
                      flex: "none",
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      border: `2px solid ${status === "next" ? "rgba(255, 255, 255, 0.5)" : colors.mint}`,
                      bgcolor: status === "done" ? colors.mint : "transparent",
                      color: "#0d0c11",
                      fontSize: "0.8125rem",
                      fontWeight: 700,
                    }}
                  >
                    {status === "done" ? (
                      <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                        <path d="m3.5 8.5 3 3 6-7" stroke="#0d0c11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : status === "now" ? (
                      <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: colors.mint }} />
                    ) : null}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Stack direction="row" sx={{ alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                      <Typography component="h3" sx={{ ...subheadingSx, fontSize: "1.0625rem" }}>
                        {item.title}
                      </Typography>
                      <Pill tone={status === "next" ? "lilac" : "mint"}>{statusLabel[status]}</Pill>
                    </Stack>
                    <Typography sx={{ ...bodySx, mt: 0.5, fontSize: "0.9375rem" }}>{item.text}</Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box>
          <Typography role="status" sx={{ m: 0, color: colors.mint, fontSize: "1.0625rem", fontWeight: 500 }}>
            {c.notify}
          </Typography>
          <Typography sx={{ m: 0, mt: 0.5, color: colors.text, fontSize: "1.0625rem", fontWeight: 500 }}>{copy.noCalls}</Typography>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} sx={{ gap: 1.5 }}>
          <Button component={RouterLink} to={homeHref(locale)} variant="contained" sx={primaryButtonSx}>
            {c.leave}
          </Button>
          <Button type="button" variant="outlined" onClick={reset} sx={secondaryButtonSx}>
            {c.restart}
          </Button>
        </Stack>
      </Stack>
    </StepShell>
  );
}
