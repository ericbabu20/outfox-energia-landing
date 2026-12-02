/**
 * Extra links in the page footer, after "Aviso legal" and "Privacidad".
 * Labels are in src/lib/i18n/landing.js (`footer`), keyed by `id`.
 *
 * An empty `href` is a PLACEHOLDER: the link is shown but does nothing yet.
 * Fill in the address when the page exists.
 */
export const footerLinks = [
  { id: "cookies", href: "" },
  { id: "terms", href: "" },
  { id: "labelling", href: "" },
  // CNMC (Spain's energy regulator) price comparison tool. Opens in a new tab.
  { id: "cnmc", href: "https://comparador.cnmc.gob.es/", external: true },
];
