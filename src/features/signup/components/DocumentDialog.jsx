import { useCallback, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { colors, headingSx, primaryButtonSx, secondaryButtonSx } from "./fieldSx";

/**
 * A scrollable document in a dialog.
 *
 * With `requireScroll`, the customer has to reach the very end before
 * `onReachedEnd` fires (that is what unlocks the consents). The text area is
 * focusable, so keyboard users can scroll it with the arrow keys and Page
 * Down. If the text is short enough to need no scrolling, opening it counts
 * as reading it.
 */
export function DocumentDialog({
  open,
  onClose,
  title,
  draftNote,
  children,
  requireScroll = false,
  done = false,
  onReachedEnd,
  hint,
  doneLabel,
  regionLabel,
  closeLabel,
}) {
  const [node, setNode] = useState(null);
  const [reached, setReached] = useState(false);
  const fullScreen = useMediaQuery("(max-width: 767px)");
  const finished = !requireScroll || done || reached;

  const check = useCallback(
    (element) => {
      if (!element) return;
      if (element.scrollTop + element.clientHeight >= element.scrollHeight - 8) {
        setReached(true);
        onReachedEnd?.();
      }
    },
    [onReachedEnd],
  );

  useEffect(() => {
    if (!open || !node || !requireScroll) return undefined;
    const frame = requestAnimationFrame(() => check(node));
    return () => cancelAnimationFrame(frame);
  }, [open, node, requireScroll, check]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="sm"
      scroll="paper"
      aria-labelledby="signup-doc-title"
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#17161c",
            backgroundImage: "none",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            borderRadius: fullScreen ? 0 : "24px",
            color: colors.text,
          },
        },
      }}
    >
      <DialogTitle component="div" sx={{ p: { xs: "20px 20px 12px", sm: "24px 28px 12px" } }}>
        <Typography id="signup-doc-title" component="h2" sx={{ ...headingSx, fontSize: "1.75rem" }}>
          {title}
        </Typography>
        {draftNote && (
          <Typography sx={{ m: 0, mt: 1, color: colors.warning, fontSize: "0.875rem" }}>{draftNote}</Typography>
        )}
      </DialogTitle>
      <DialogContent
        dividers
        ref={setNode}
        onScroll={requireScroll ? (event) => check(event.currentTarget) : undefined}
        tabIndex={0}
        role="region"
        aria-label={regionLabel ?? title}
        sx={{
          px: { xs: "20px", sm: "28px" },
          height: { sm: "min(52vh, 460px)" },
          borderColor: colors.hairline,
          "&:focus-visible": { outline: `2px solid ${colors.lilac}`, outlineOffset: -2 },
        }}
      >
        {children}
      </DialogContent>
      <DialogActions sx={{ p: { xs: "16px 20px", sm: "16px 28px 24px" }, gap: 1.5, flexWrap: "wrap", justifyContent: "space-between" }}>
        <Box role="status" aria-live="polite" sx={{ color: finished ? colors.mint : colors.muted, fontSize: "0.9375rem", flex: "1 1 200px" }}>
          {requireScroll ? (finished ? doneLabel : hint) : null}
        </Box>
        <Button
          type="button"
          variant={finished ? "contained" : "outlined"}
          onClick={onClose}
          sx={finished ? primaryButtonSx : secondaryButtonSx}
        >
          {closeLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
