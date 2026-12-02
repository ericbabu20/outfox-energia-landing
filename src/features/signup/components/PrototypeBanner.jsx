import Box from "@mui/material/Box";
import { useSignup } from "../SignupContext";
import { colors } from "./fieldSx";

/** Shown at the top of every signup screen so nobody mistakes this for the real thing. */
export function PrototypeBanner() {
  const { copy } = useSignup();
  return (
    <Box
      role="note"
      aria-label={copy.bannerLabel}
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        px: 2,
        py: "8px",
        minHeight: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        bgcolor: "#2a1d08",
        borderBottom: "1px solid rgba(255, 217, 138, 0.5)",
        color: colors.warning,
        fontSize: "0.875rem",
        fontWeight: 500,
        letterSpacing: "0.01em",
        lineHeight: 1.35,
      }}
    >
      {copy.banner}
    </Box>
  );
}
