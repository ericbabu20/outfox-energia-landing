import { LangToggle } from "../../components/LangToggle";
import { ph } from "../../lib/dev";

/**
 * The thin bar above the main header (desktop and tablet): Hogares | Negocios | Ayuda and the ES / EN switch.
 * "Negocios" is not offered yet, so it is plain text with a "Próximamente" badge, not a link that leads nowhere.
 * It folds away once the page scrolls (see features/hero/hero.css). On phones these links live in the burger menu.
 */
export function UtilityBar({ locale, copy, landing, onSelectLocale }) {
  const u = landing.util;
  return (
    <div className="ox-util">
      <div className="ox-util-in">
        <nav aria-label={u.label}>
          <ul className="ox-util-links">
            <li>
              <a href="#top" aria-current="page">
                {u.homes}
              </a>
            </li>
            <li>
              <span className="ox-util-off" {...ph('Negocios: show "Próximamente" only if the business offer is not ready at launch')}>
                {u.business}
                <small>{u.soon}</small>
              </span>
            </li>
            <li>
              <a href="#ayuda">{u.help}</a>
            </li>
          </ul>
        </nav>
        <LangToggle locale={locale} label={copy.langLabel} onSelect={onSelectLocale} tone="scene" compact />
      </div>
    </div>
  );
}
