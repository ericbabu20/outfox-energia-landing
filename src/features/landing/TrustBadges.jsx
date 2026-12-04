import { ph } from "../../lib/dev";

const svgProps = { width: 26, height: 26, viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true" };
const line = { stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

const icons = {
  // Sin permanencia: an open padlock
  noLockIn: (
    <svg {...svgProps}>
      <rect x="7" y="14" width="18" height="12" rx="3" {...line} />
      <path d="M11 14v-3.5a5 5 0 0 1 9.6-2" {...line} />
      <path d="M16 19v3" {...line} />
    </svg>
  ),
  // Sin cortes en el cambio: a plug that stays connected
  noCuts: (
    <svg {...svgProps}>
      <path d="M12 5v5M20 5v5" {...line} />
      <path d="M9 10h14v4a7 7 0 0 1-14 0v-4Z" {...line} />
      <path d="M16 21v6" {...line} />
    </svg>
  ),
  // Cambio gratis: two arrows swapping
  freeSwitch: (
    <svg {...svgProps}>
      <path d="M6 12h17m0 0-4-4m4 4-4 4" {...line} />
      <path d="M26 21H9m0 0 4-4m-4 4 4 4" {...line} />
    </svg>
  ),
  // Nunca te llamamos para vender: a phone with a bar across it
  noSalesCalls: (
    <svg {...svgProps}>
      <path d="M10 6h4l2 5-2.6 1.6a12 12 0 0 0 5.9 5.9L21 16l5 2v4a3 3 0 0 1-3 3A17 17 0 0 1 7 9a3 3 0 0 1 3-3Z" {...line} />
      <path d="M5 5l22 22" {...line} />
    </svg>
  ),
};

export { icons as badgeIcons };

/**
 * The four reassurance promises, shown INSIDE the hero under the postcode box (dark glass strip, same look as the
 * quote card). Styles: features/hero/hero.css (.ox-badges). Text comes from landing.badges (src/lib/i18n/landing.js).
 */
export function TrustBadges({ copy }) {
  const c = copy.badges;
  return (
    <ul className="ox-badges" aria-label={c.label}>
      {c.items.map((item) => (
        <li
          key={item.id}
          className="ox-badge"
          {...(item.id === "noSalesCalls" ? ph('4th promise: pick one. Suggested "Nunca te llamamos para vender"; alternative "Precio fijo 12 meses" (only 2 of 3 tariffs)') : {})}
        >
          <span className="ox-badge-icon" aria-hidden="true">
            {icons[item.id]}
          </span>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
