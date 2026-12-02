const easing = "cubic-bezier(0.16, 1, 0.3, 1)";

const rise = [
  { opacity: 0, transform: "translateY(16px)" },
  { opacity: 1, transform: "translateY(0)" },
];

/** Plays the hero entrance and returns a cleanup that cancels it. */
export function playHeroEntrance(root) {
  const html = document.documentElement;
  if (!html.classList.contains("motion")) return () => {};

  const running = [];
  const play = (element, keyframes, delay, duration = 760) => {
    const animation = element?.animate(keyframes, { duration, delay, easing, fill: "both" });
    if (animation) running.push(animation);
  };
  const all = (selector) => root.querySelectorAll(selector);

  try {
    // The header fades in; the hero scene itself animates through CSS (see features/hero/hero.css).
    all(".header .rise").forEach((element, index) => play(element, rise, 60 + index * 70, 720));
    play(root.querySelector(".hero-logo"), [{ opacity: 0 }, { opacity: 1 }], 280, 800);  } catch {
    html.classList.remove("motion");
  }

  return () => running.forEach((animation) => animation.cancel());
}

