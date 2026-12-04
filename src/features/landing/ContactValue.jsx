import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { contact } from "../../config/contact";
import { legalMarker } from "../../config/legal";
import { ph } from "../../lib/dev";
import { tk } from "../../styles/tokens";
import { focusRing } from "./ui";

export const contactTextSx = { m: 0, color: tk.text, fontSize: 16, lineHeight: 1.45 };

/**
 * One contact detail. Empty value (src/config/contact.js) = PLACEHOLDER: shows "[POR CONFIRMAR]" and, in development,
 * a dashed outline. There is ONE phone number for the whole site: use <ContactPhone/> wherever it is shown.
 */
export function ContactValue({ value, href, locale, note, sx }) {
  const clean = value.trim();
  if (!clean) {
    return (
      <Typography {...ph(note)} sx={{ ...contactTextSx, ...sx }}>
        {legalMarker(locale)}
      </Typography>
    );
  }
  return (
    <Link href={href} sx={{ ...contactTextSx, textDecorationColor: tk.textMuted, "&:focus-visible": focusRing, ...sx }}>
      {clean}
    </Link>
  );
}

/** The one inbound phone number (src/config/contact.js). PLACEHOLDER until it is filled in: 9XX XXX XXX. */
export function ContactPhone({ locale, sx }) {
  return (
    <ContactValue
      value={contact.phone}
      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
      locale={locale}
      note="the ONE phone number for the whole site: 9XX XXX XXX (src/config/contact.js)"
      sx={sx}
    />
  );
}

export function ContactEmail({ locale, sx }) {
  return (
    <ContactValue
      value={contact.email}
      href={`mailto:${contact.email.trim()}`}
      locale={locale}
      note="support email address (src/config/contact.js)"
      sx={sx}
    />
  );
}
