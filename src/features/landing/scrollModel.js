/**
 * Shared scroll maths for the pinned statement and the bowl glow behind it.
 *
 * `q` is "how many screens the page has scrolled since the hero's bottom edge reached the bottom of the window".
 * On a desktop the hero is exactly one screen tall, so q is simply scrollY / window height. On a phone the hero is taller
 * than the window, so the offset keeps the animation starting at the same moment.
 */
export const clamp01 = (value) => Math.min(1, Math.max(0, value));

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function heroQ() {
  const vh = window.innerHeight;
  const hero = document.querySelector(".ox-hero, .hx-hero");
  const heroHeight = hero ? hero.offsetHeight : vh;
  return (window.scrollY - (heroHeight - vh)) / vh;
}

/** Calls `update` on scroll and resize, at most once per frame. Returns a function that stops listening. */
export function onScrollFrame(update) {
  let frame = 0;
  const schedule = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    if (frame) window.cancelAnimationFrame(frame);
  };
}
