import Box from "@mui/material/Box";
import { colors } from "./fieldSx";

/**
 * The fox as a small guide at the top of each step.
 *  - FoxGuide: on tablets and desktops, the fox with a speech bubble holding one short line.
 *  - FoxAvatar: on phones, a small round picture that sits beside the step title.
 * Both are decorative (the line is also plain text for screen readers).
 */

const foxSrc = "/media/fox-blink.webp";

const hop = {
  "@keyframes signup-fox-hop": {
    "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
    "35%": { transform: "translateY(-14px) rotate(-4deg)" },
    "65%": { transform: "translateY(-6px) rotate(3deg)" },
  },
  "@media (prefers-reduced-motion: no-preference)": { animation: "signup-fox-hop 1.3s ease-in-out 3" },
};

export function FoxGuide({ line, celebrate = false }) {
  return (
    <Box
      sx={{
        display: { xs: "none", sm: "flex" },
        alignItems: "flex-end",
        gap: "14px",
        mb: 3,
        mt: "-6px",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          flex: "none",
          position: "relative",
          width: celebrate ? 96 : 68,
          ...(celebrate ? hop : {}),
          "& img": { display: "block", width: "100%", height: "auto" },
        }}
      >
        <img src={foxSrc} alt="" width={512} height={768} />
        {celebrate && <Sparkles />}
      </Box>
      <Box
        sx={{
          position: "relative",
          mb: celebrate ? "28px" : "16px",
          px: "16px",
          py: "10px",
          borderRadius: "16px 16px 16px 4px",
          border: `1px solid ${colors.hairline}`,
          bgcolor: "rgba(255, 255, 255, 0.07)",
          color: colors.text,
          fontSize: "1.0625rem",
          lineHeight: 1.4,
        }}
      >
        {line}
      </Box>
    </Box>
  );
}

/** Round head-and-shoulders crop of the fox, for phones. */
export function FoxAvatar({ size = 48 }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        display: { xs: "block", sm: "none" },
        flex: "none",
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        border: `1.5px solid ${colors.lilac}`,
        bgcolor: "rgba(255, 255, 255, 0.08)",
        "& img": { display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 6%", transform: "scale(1.15)", transformOrigin: "50% 18%" },
      }}
    >
      <img src={foxSrc} alt="" width={512} height={768} />
    </Box>
  );
}

/** A few twinkling stars around the fox on the welcome screen. */
function Sparkles() {
  const stars = [
    { top: -6, left: -10, size: 16, delay: "0s" },
    { top: 6, right: -14, size: 12, delay: "0.4s" },
    { top: 46, left: -18, size: 10, delay: "0.8s" },
    { top: 34, right: -20, size: 14, delay: "0.2s" },
  ];
  return stars.map((star, index) => (
    <Box
      key={index}
      component="span"
      sx={{
        position: "absolute",
        ...star,
        fontSize: star.size,
        color: colors.mint,
        "@keyframes signup-twinkle": { "0%, 100%": { opacity: 0.25, transform: "scale(0.8)" }, "50%": { opacity: 1, transform: "scale(1.15)" } },
        "@media (prefers-reduced-motion: no-preference)": { animation: `signup-twinkle 1.6s ease-in-out ${star.delay} infinite` },
      }}
    >
      ✦
    </Box>
  ));
}
