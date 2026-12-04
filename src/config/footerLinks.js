/**
 * The page footer: four columns, Tarifas · Ayuda · Empresa · Legal. Labels are in src/lib/i18n/landing.js
 * (`footer.columns`, `footer.links`), keyed by `id`.
 *
 * Each link is one of:
 *  - `route`: "notice" | "privacy"   a legal page of this site (works in ES and EN);
 *  - `href`: "#..." or "https://..."  a part of the page or another site (`external: true` opens a new tab);
 *  - `soon: true`                     not offered yet: shown as plain text with "Próximamente";
 *  - an empty `href`                  PLACEHOLDER: the page does not exist yet. The link is shown but does nothing.
 *                                     Fill in the address when it exists.
 */
export const footerColumns = [
  {
    id: "tariffs",
    links: [
      { id: "power", href: "#tarifas" },
      { id: "gas", soon: true },
      { id: "solar", soon: true },
    ],
  },
  {
    id: "help",
    links: [
      { id: "faq", href: "#preguntas" },
      { id: "bill", href: "#factura" },
      { id: "contact", href: "#ayuda" },
      { id: "complaints", href: "#ayuda" },
    ],
  },
  {
    id: "company",
    links: [
      { id: "how", href: "#como-funciona" },
      { id: "uk", href: "https://outfox.energy/", external: true },
    ],
  },
  {
    id: "legal",
    links: [
      { id: "notice", route: "notice" },
      { id: "privacy", route: "privacy" },
      { id: "cookies", href: "" },
      { id: "terms", href: "" },
      { id: "complaintForms", href: "" },
      // Official government information about the bono social.
      { id: "bono", href: "https://www.bonosocial.gob.es/", external: true },
      // CNMC (Spain's energy regulator) price comparison tool.
      { id: "cnmc", href: "https://comparador.cnmc.gob.es/", external: true },
    ],
  },
];
