import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { Link as RouterLink } from "react-router";
import { messages } from "../lib/i18n/messages";
import { legalNoticeHref, privacyHref } from "../lib/routes";
import { fluidU } from "../theme";

const footerLinkSx = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
  px: 1,
  color: "#d3d3d7",
  textDecoration: "underline",
  textUnderlineOffset: "2px",
};

/**
 * `newTab`: open the legal pages in a new tab (the signup prototype does, so nothing typed is lost).
 * `extraLinks`: more links after Privacidad, as `{ id, label, href?, external? }`.
 * A link without an `href` is a placeholder: it is shown but does nothing yet.
 */
export function Footer({ locale, cookieSettings, newTab = false, extraLinks }) {
  const copy = messages[locale];
  const tabProps = newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Stack
      className="footer"
      component="footer"
      direction="row"
      sx={{
        position: "relative",
        zIndex: 3,
        justifyContent: "center",
        alignItems: "center",
        gap: extraLinks ? "4px 8px" : `calc(8 * ${fluidU})`,
        m: 0,
        width: "100%",
        flex: "none",
        color: "#b9b8bb",
        fontSize: extraLinks ? 14 : `calc(18 * ${fluidU})`,
        flexWrap: extraLinks ? "wrap" : { xs: "wrap", sm: "nowrap" },
        rowGap: "4px",
      }}
    >
      <span>{copy.footerRights}</span>
      <Link component={RouterLink} to={legalNoticeHref(locale)} sx={footerLinkSx} {...tabProps}>
        {copy.legalNotice}
      </Link>
      <Link component={RouterLink} to={privacyHref(locale)} sx={footerLinkSx} {...tabProps}>
        {copy.privacy}
      </Link>
      {extraLinks?.map((link) =>
        link.href ? (
          <Link
            key={link.id}
            href={link.href}
            sx={footerLinkSx}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link.label}
          </Link>
        ) : (
          <Link
            key={link.id}
            href="#"
            title={link.soon}
            onClick={(event) => event.preventDefault()}
            sx={footerLinkSx}
          >
            {link.label}
          </Link>
        ),
      )}
      {cookieSettings && (
        <Link
          href="#cookie-settings"
          onClick={(event) => {
            event.preventDefault();
            cookieSettings.onOpen();
          }}
          sx={footerLinkSx}
        >
          {cookieSettings.label}
        </Link>
      )}
    </Stack>
  );
}
