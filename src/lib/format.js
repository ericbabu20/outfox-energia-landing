/** Fill {placeholders} in a copy string. Unknown placeholders are left as they are. */
export function fmt(template, vars = {}) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
}

const intlLocale = (locale) => (locale === "en" ? "en-GB" : "es-ES");

/** 71.2 -> "71,20 €" (es) or "€71.20" (en). */
export function formatMoney(value, locale) {
  return new Intl.NumberFormat(intlLocale(locale), { style: "currency", currency: "EUR" }).format(value);
}

/** Unit rates, always with four decimals: 0.1389 -> "0,1389". */
export function formatRate(value, locale, digits = 4) {
  return new Intl.NumberFormat(intlLocale(locale), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/** 4.6 -> "4,6" (es) or "4.6" (en). */
export function formatNumber(value, locale, maximumFractionDigits = 2) {
  return new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits }).format(value);
}

export function formatPercent(rate, locale) {
  return formatNumber(rate * 100, locale, 2);
}

/** ISO date -> "20 de mayo de 1990". */
export function formatDate(iso, locale) {
  const [year, month, day] = String(iso).split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(year, month - 1, day),
  );
}
