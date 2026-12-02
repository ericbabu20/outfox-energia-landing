import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { fmt } from "../format";
import { STEP, TOTAL_STEPS, useSignup } from "../SignupContext";
import { colors } from "./fieldSx";

/**
 * Five segments, one per step, with the step names underneath (hidden on
 * small screens, where the line above the bar says the same thing) and
 * "Unos 5 minutos" on the right.
 */
export function ProgressBar() {
  const { copy, state } = useSignup();
  const done = state.step === STEP.welcome;
  const current = done ? TOTAL_STEPS : Math.min(state.step + 1, TOTAL_STEPS);
  const names = copy.progress.steps;

  const summary = done
    ? copy.progress.complete
    : `${fmt(copy.progress.stepOf, { current, total: TOTAL_STEPS })} · ${names[current - 1]}`;

  return (
    <Box component="nav" aria-label={copy.progress.label} sx={{ mb: 2.5 }}>
      <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 2, mb: 1 }}>
        <Typography id="signup-progress-text" sx={{ m: 0, color: colors.text, fontSize: "0.9375rem", fontWeight: 500 }}>
          {summary}
        </Typography>
        {!done && (
          <Typography sx={{ m: 0, flex: "none", color: colors.muted, fontSize: "0.875rem" }}>{copy.progress.time}</Typography>
        )}
      </Box>
      <Box
        role="progressbar"
        aria-labelledby="signup-progress-text"
        aria-valuemin={0}
        aria-valuemax={TOTAL_STEPS}
        aria-valuenow={current}
        aria-valuetext={summary}
        sx={{ display: "grid", gridTemplateColumns: `repeat(${TOTAL_STEPS}, 1fr)`, gap: "6px" }}
      >
        {names.map((name, index) => {
          const number = index + 1;
          const filled = number <= current;
          const isCurrent = number === current && !done;
          return (
            <Box
              key={name}
              aria-hidden="true"
              sx={{
                height: 6,
                borderRadius: 999,
                bgcolor: isCurrent ? "#ffffff" : filled ? colors.lilac : "rgba(255, 255, 255, 0.22)",
              }}
            />
          );
        })}
      </Box>
      <Box
        component="ol"
        sx={{
          display: { xs: "none", sm: "grid" },
          gridTemplateColumns: `repeat(${TOTAL_STEPS}, 1fr)`,
          gap: "6px",
          m: 0,
          mt: 1,
          p: 0,
          listStyle: "none",
        }}
      >
        {names.map((name, index) => {
          const number = index + 1;
          return (
            <Box
              component="li"
              key={name}
              aria-current={number === current && !done ? "step" : undefined}
              sx={{
                color: number <= current ? colors.text : colors.faint,
                fontSize: "0.8125rem",
                fontWeight: number === current && !done ? 600 : 400,
                lineHeight: 1.3,
              }}
            >
              {name}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
