import { useEffect, useId, useMemo, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { ph } from "../../lib/dev";
import { radius, tk } from "../../styles/tokens";
import { ContactPhone } from "./ContactValue";
import { focusRing, headingFont, outlinePillSx, primaryPillSx } from "./ui";

/** The next five working days, starting tomorrow. Dates are made in the visitor's own language. */
function nextWorkingDays(locale, count = 5) {
  const days = [];
  const cursor = new Date();
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() === 0 || cursor.getDay() === 6) continue;
    const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
    days.push({
      iso,
      label: new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { weekday: "long", day: "numeric", month: "long" }).format(cursor),
    });
  }
  return days;
}

const iconProps = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" };
const stroke = { stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

const ChatIcon = () => (
  <svg {...iconProps}>
    <path d="M4 5.5h16v10.5H11l-4.5 3.5V16H4V5.5Z" {...stroke} />
  </svg>
);
const CloseIcon = () => (
  <svg {...iconProps}>
    <path d="m6 6 12 12M18 6 6 18" {...stroke} />
  </svg>
);
const QuestionIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="8.5" {...stroke} />
    <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5M12 16.4v.1" {...stroke} />
  </svg>
);
const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M6.5 4h3l1.3 3.5-1.9 1.3a10 10 0 0 0 4.3 4.3l1.3-1.9L18 12.5v3A2.5 2.5 0 0 1 15.5 18 11.5 11.5 0 0 1 4 6.5 2.5 2.5 0 0 1 6.5 4Z" {...stroke} />
  </svg>
);

function Option({ icon, heading, children, ...rest }) {
  return (
    <Box sx={{ display: "flex", gap: "12px", alignItems: "flex-start" }} {...rest}>
      <Box aria-hidden="true" sx={{ flex: "none", width: 40, height: 40, display: "grid", placeItems: "center", borderRadius: "50%", bgcolor: tk.accentFill, color: tk.iconStroke, border: `1px solid ${tk.accentBorder}` }}>
        {icon}
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography component="h3" sx={{ m: 0, fontFamily: headingFont, fontSize: 17, fontWeight: 600, lineHeight: 1.3 }}>
          {heading}
        </Typography>
        {children}
      </Box>
    </Box>
  );
}

/**
 * The help button, bottom-right, and the small panel it opens. One phone number, a "book a call" picker (the visitor
 * chooses the day and the time, so nobody calls them uninvited) and no callback forms.
 * It is NOT a blocking modal: the page behind stays usable, Escape closes it and focus goes back to the button.
 */
export function ChatLauncher({ copy, locale }) {
  const c = copy.chat;
  const [open, setOpen] = useState(false);
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState("morning");
  const [booked, setBooked] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const titleId = useId();
  const days = useMemo(() => nextWorkingDays(locale), [locale]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const goToFaq = () => {
    setOpen(false);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("preguntas")?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  };

  return (
    <Box sx={{ position: "fixed", right: { xs: 12, sm: 24 }, bottom: { xs: 12, sm: 24 }, zIndex: 35, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px", maxWidth: "calc(100vw - 24px)" }}>
      {open && (
        <Box
          ref={panelRef}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          sx={{
            width: 360,
            maxWidth: "100%",
            maxHeight: "min(78svh, 640px)",
            overflowY: "auto",
            boxSizing: "border-box",
            p: "20px",
            borderRadius: radius.card,
            bgcolor: tk.popoverBg,
            color: tk.text,
            border: `1px solid ${tk.surfaceBorder}`,
            boxShadow: tk.popoverShadow,
            display: "grid",
            gap: "18px",
            "&:focus": { outline: "none" },
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start" }}>
            <Box>
              <Typography id={titleId} component="p" sx={{ m: 0, fontFamily: headingFont, fontSize: 22, fontWeight: 500, letterSpacing: "-0.02em" }}>
                {c.title}
              </Typography>
              <Typography sx={{ m: "2px 0 0", color: tk.textMuted, fontSize: 15 }}>{c.lead}</Typography>
            </Box>
            <IconButton type="button" aria-label={c.close} onClick={close} sx={{ flex: "none", width: 44, height: 44, color: tk.text, "&:focus-visible": focusRing }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Option icon={<QuestionIcon />} heading={c.faqTitle}>
            <Typography sx={{ m: "2px 0 8px", color: tk.textMuted, fontSize: 15 }}>{c.faqText}</Typography>
            <Button type="button" onClick={goToFaq} sx={{ ...outlinePillSx, minHeight: 44, px: "20px", fontSize: 15 }}>
              {c.faqTitle}
            </Button>
          </Option>

          <Option icon={<ChatIcon />} heading={c.chatTitle} {...ph("chat: connect the chat provider (nothing exists in the code yet). Until then this says 'soon'")}>
            <Typography sx={{ m: "2px 0 0", color: tk.textMuted, fontSize: 15 }}>{c.chatText}</Typography>
          </Option>

          <Option icon={<PhoneIcon />} heading={c.callTitle}>
            <Box sx={{ mt: "2px" }}>
              <ContactPhone locale={locale} sx={{ fontSize: 18, fontWeight: 600 }} />
            </Box>
            <Typography {...ph("support hours: confirm with Operations")} sx={{ m: "2px 0 0", color: tk.textMuted, fontSize: 15 }}>
              {c.callHours}
            </Typography>
          </Option>

          <Typography {...ph("support promise: confirm with Operations (response time)")} sx={{ m: 0, p: "12px 14px", borderRadius: radius.control, bgcolor: tk.noteBg, border: `1px solid ${tk.noteBorder}`, fontSize: 15, lineHeight: 1.45 }}>
            {c.promise}
          </Typography>

          <Box
            component="form"
            aria-label={c.bookTitle}
            onSubmit={(event) => {
              event.preventDefault();
              setBooked(true);
            }}
            {...ph("book a call: needs a booking system / team calendar. Keep or remove with Operations")}
            sx={{ display: "grid", gap: "12px", pt: "16px", borderTop: `1px solid ${tk.divider}` }}
          >
            <Box>
              <Typography component="h3" sx={{ m: 0, fontFamily: headingFont, fontSize: 17, fontWeight: 600 }}>
                {c.bookTitle}
              </Typography>
              <Typography sx={{ m: "2px 0 0", color: tk.textMuted, fontSize: 15 }}>{c.bookText}</Typography>
            </Box>
            {booked ? (
              <Box role="status" sx={{ display: "grid", gap: "10px" }}>
                <Typography sx={{ m: 0, fontSize: 15, lineHeight: 1.45, color: tk.accentText, fontWeight: 500 }}>
                  {c.booked} ({days[dayIndex].label}, {c.slots[slot]})
                </Typography>
                <Button type="button" onClick={() => setBooked(false)} sx={{ ...outlinePillSx, minHeight: 44, px: "20px", fontSize: 15, justifySelf: "start" }}>
                  {c.change}
                </Button>
              </Box>
            ) : (
              <>
                <Box component="label" sx={{ display: "grid", gap: "6px", fontSize: 14, fontWeight: 600, color: tk.textSoft }}>
                  {c.dayLabel}
                  <Box
                    component="select"
                    value={dayIndex}
                    onChange={(event) => setDayIndex(Number(event.target.value))}
                    sx={{ height: 48, px: "14px", borderRadius: radius.control, border: `1.5px solid ${tk.inputBorder}`, bgcolor: tk.inputBg, color: tk.text, font: "inherit", fontSize: 16, textTransform: "capitalize", "&:focus-visible": focusRing }}
                  >
                    {days.map((day, index) => (
                      <option key={day.iso} value={index}>
                        {day.label}
                      </option>
                    ))}
                  </Box>
                </Box>
                <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, display: "grid", gap: "8px" }}>
                  <Box component="legend" sx={{ p: 0, mb: "6px", fontSize: 14, fontWeight: 600, color: tk.textSoft }}>
                    {c.slotLabel}
                  </Box>
                  {["morning", "afternoon"].map((id) => (
                    <Box
                      key={id}
                      component="label"
                      sx={{ display: "flex", alignItems: "center", gap: "10px", minHeight: 48, px: "14px", borderRadius: radius.control, border: `1.5px solid ${slot === id ? tk.outlineBorder : tk.inputBorder}`, bgcolor: slot === id ? tk.accentFill : tk.inputBg, fontSize: 15, cursor: "pointer", "&:has(input:focus-visible)": focusRing }}
                    >
                      <Box component="input" type="radio" name="ox-call-slot" value={id} checked={slot === id} onChange={() => setSlot(id)} sx={{ width: 20, height: 20, accentColor: "#7100f1", m: 0 }} />
                      {c.slots[id]}
                    </Box>
                  ))}
                </Box>
                <Button type="submit" sx={{ ...primaryPillSx, minHeight: 48, fontSize: 16 }}>
                  {c.bookButton}
                </Button>
              </>
            )}
          </Box>
        </Box>
      )}
      <Button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => (open ? close() : setOpen(true))}
        startIcon={<ChatIcon />}
        sx={{ ...primaryPillSx, minHeight: 52, px: "24px", fontSize: 16, boxShadow: "0 10px 30px rgba(20, 0, 60, 0.35)", "& .MuiButton-startIcon": { mr: "8px", ml: 0 } }}
      >
        {c.launcher}
      </Button>
    </Box>
  );
}
