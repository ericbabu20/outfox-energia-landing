import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import { footerColumns } from "../../config/footerLinks";
import { legal, legalMarker, legalRegistry, legalText } from "../../config/legal";
import { ph } from "../../lib/dev";
import { legalNoticeHref, privacyHref } from "../../lib/routes";
import { radius, tk } from "../../styles/tokens";
import { Wordmark } from "../../components/Wordmark";
import { headingFont, sectionWidth } from "./ui";

const footerFocus = { outline: "2px solid #ffffff", outlineOffset: 3 };

const linkSx = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
  color: tk.panelMuted,
  fontSize: 15,
  textDecoration: "none",
  "&:hover": { color: tk.panelText, textDecoration: "underline" },
  "&:focus-visible": footerFocus,
};

const textSx = { display: "inline-flex", alignItems: "center", minHeight: 44, gap: "2px 8px", flexWrap: "wrap", color: tk.panelMuted, fontSize: 15 };

function FooterLink({ link, label, locale, soon }) {
  if (link.route) {
    const to = link.route === "notice" ? legalNoticeHref(locale) : privacyHref(locale);
    return (
      <Box component={RouterLink} to={to} sx={linkSx}>
        {label}
      </Box>
    );
  }
  if (link.soon || !link.href) {
    return (
      <Box component="span" {...(link.soon ? {} : ph(`footer link "${link.id}": add the address (src/config/footerLinks.js)`))} sx={textSx}>
        {label}
        <Box component="span" sx={{ px: "8px", py: "1px", borderRadius: radius.pill, bgcolor: tk.chipBg, border: `1px solid ${tk.chipBorder}`, color: tk.chipText, fontSize: 14, fontWeight: 600 }}>
          {soon}
        </Box>
      </Box>
    );
  }
  return (
    <Box component="a" href={link.href} sx={linkSx} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {label}
    </Box>
  );
}

function CompanyRow({ label, value, locale, note }) {
  const known = value && !value.startsWith("[");
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "180px minmax(0, 1fr)" }, gap: { xs: 0, sm: "12px" } }}>
      <Box component="dt" sx={{ color: tk.panelMuted, fontSize: 14 }}>
        {label}
      </Box>
      <Box component="dd" sx={{ m: 0, overflowWrap: "anywhere", fontSize: 15, color: tk.panelText }} {...(known ? {} : ph(note))}>
        {value || legalMarker(locale)}
      </Box>
    </Box>
  );
}

/** Page footer: logo, four link columns (Tarifas, Ayuda, Empresa, Legal) and the company details. Text is 14px or more. */
export function SiteFooter({ copy, locale }) {
  const f = copy.footer;
  return (
    <Box component="footer" className="ox-page" sx={{ position: "relative", zIndex: 3, bgcolor: tk.panelBg, color: tk.panelText, py: { xs: "40px", md: "56px" } }}>
      <Box sx={{ ...sectionWidth, display: "grid", gap: { xs: "32px", md: "44px" } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 3fr)" }, gap: { xs: "28px", md: "48px" }, alignItems: "start" }}>
          <Box sx={{ color: tk.panelText, fontFamily: headingFont, fontWeight: 700, fontSize: 22, letterSpacing: "-0.025em" }}>
            <Wordmark style={{ display: "block", width: 200, height: "auto" }} />
          </Box>
          <Box component="nav" aria-label={f.columnsLabel} sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" }, gap: { xs: "24px 16px", md: "24px" } }}>
            {footerColumns.map((column) => (
              <Box key={column.id} sx={{ minWidth: 0 }}>
                <Typography component="p" sx={{ m: "0 0 6px", color: tk.panelText, fontFamily: headingFont, fontSize: 16, fontWeight: 500 }}>
                  {f.columns[column.id]}
                </Typography>
                <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid" }}>
                  {column.links.map((link) => (
                    <li key={link.id}>
                      <FooterLink link={link} label={f.links[link.id]} locale={locale} soon={f.soon} />
                    </li>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ pt: "28px", borderTop: `1px solid ${tk.panelLine}`, display: "grid", gap: "20px" }}>
          <Box sx={{ display: "grid", gap: "8px" }}>
            <Typography component="h2" sx={{ m: 0, color: tk.panelText, fontFamily: headingFont, fontSize: 16, fontWeight: 500 }}>
              {f.companyTitle}
            </Typography>
            <Box component="dl" sx={{ m: 0, display: "grid", gap: "6px", maxWidth: 760 }}>
              <CompanyRow label={f.company.name} value={legalText(legal.companyName, locale)} locale={locale} note="company name: confirm" />
              <CompanyRow label={f.company.nif} value={legalText(legal.nif, locale)} locale={locale} note="CIF: confirm" />
              <CompanyRow label={f.company.address} value={legalText(legal.address, locale)} locale={locale} note="address: confirm" />
              <CompanyRow label={f.company.registry} value={legalRegistry(locale)} locale={locale} note="Registro Mercantil: confirm" />
              <CompanyRow label={f.company.retailer} value={legalText(legal.retailerRegisterNumber, locale)} locale={locale} note="retailer registration number (comercializadora): Legal to provide (src/config/legal.js)" />
            </Box>
          </Box>
          <Typography sx={{ m: 0, color: tk.panelMuted, fontSize: 14, lineHeight: 1.5 }}>
            {f.rights}. {f.pricesNote}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
