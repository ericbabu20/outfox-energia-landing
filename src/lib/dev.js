/**
 * Development helpers.
 *
 * `ph(note)` marks an element as a PLACEHOLDER that someone must confirm before launch.
 * Spread it onto the element that shows the placeholder:  <p {...ph("hours: confirm with Operations")}>
 * - In development (npm run dev) the element gets a dashed orange outline (see src/theme.js) and a tooltip.
 * - In a production build it adds nothing at all, so nothing leaks to customers.
 * The DevBar (src/features/landing/DevBar.jsx) counts the marked elements on the page.
 */
export const isDev = Boolean(import.meta.env?.DEV);

export function ph(note) {
  return isDev ? { "data-placeholder": note, title: `PLACEHOLDER: ${note}` } : {};
}
