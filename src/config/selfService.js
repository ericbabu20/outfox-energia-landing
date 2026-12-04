/**
 * "¿Qué necesitas hacer?" quick links. The words are in src/lib/i18n/landing.js (selfService.items), keyed by `id`.
 *
 * Where each one goes:
 *  - `to: "signup"`  the signup prototype (/contratar);
 *  - `href: "#..."`  a part of the home page;
 *  - empty `href`    PLACEHOLDER: the customer portal does not exist yet, so the card says "Próximamente" and does
 *                    nothing. Put the route in `href` when the page exists.
 */
export const selfServiceItems = [
  { id: "signup", to: "signup" },
  { id: "switch", to: "signup" },
  { id: "reading", href: "" },
  { id: "invoices", href: "" },
  { id: "holder", href: "" },
  { id: "complaint", href: "#ayuda" },
];
