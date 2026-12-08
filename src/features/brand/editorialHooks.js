import { useEffect } from "react";

const GREY = [138, 131, 150]; // statement words before they are filled (matches --ed-grey)
const WHITE = [244, 244, 244]; // ... and after (matches --ed-white)

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const mix = (amount) => GREY.map((from, index) => Math.round(from + (WHITE[index] - from) * amount));

function reducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

/** Counts a number up from 0 to its `data-count` over `duration` ms. */
function countUp(element, duration, delay, frames) {
  const target = Number(element.dataset.count);
  const startTimer = window.setTimeout(() => {
    const start = performance.now();
    const tick = (now) => {
      const progress = clamp01((now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      element.textContent = String(Math.round(target * eased));
      if (progress < 1) frames.current = window.requestAnimationFrame(tick);
    };
    frames.current = window.requestAnimationFrame(tick);
  }, delay);
  return startTimer;
}

/**
 * The scroll and counting motion of the editorial home page (the load animation is plain CSS):
 *  - the fox drifts slowly (0.12x of the scroll) while the hero is on screen;
 *  - the words of the statement fill from grey to white in reading order, with a soft edge of 3 words;
 *  - the numbers in the hero count up on load, the ones in the trust panel when it scrolls into view,
 *    where the round icons also pop in.
 * With reduced motion everything is simply shown finished.
 */
export function useEditorialMotion(rootRef, locale) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const counters = [...root.querySelectorAll("[data-count]")];
    const words = [...root.querySelectorAll(".ed-w")];
    const statement = root.querySelector(".ed-st-text");
    const hero = root.querySelector(".ed-hero");
    const panel = root.querySelector(".ed-panel");

    const fillWords = (progress) => {
      const count = words.length;
      words.forEach((word, index) => {
        const filled = clamp01((progress * (count + 3) - index) / 3);
        word.style.color = `rgb(${mix(filled).join(",")})`;
      });
    };

    if (reducedMotion()) {
      counters.forEach((element) => {
        element.textContent = element.dataset.count;
      });
      fillWords(1);
      panel?.classList.add("in");
      return undefined;
    }

    const timers = [];
    const frames = { current: 0 };
    const startGroup = (group, delay) =>
      counters.filter((element) => element.dataset.countGroup === group).forEach((element) => timers.push(countUp(element, 1400, delay, frames)));

    startGroup("hero", 700);

    let observer;
    if (panel && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          panel.classList.add("in");
          startGroup("trust", 200);
          observer.disconnect();
        },
        { threshold: 0.35 },
      );
      observer.observe(panel);
    } else {
      panel?.classList.add("in");
      counters.forEach((element) => {
        element.textContent = element.dataset.count;
      });
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const viewport = window.innerHeight;
      if (hero) {
        const drift = Math.min(window.scrollY, hero.offsetHeight) * 0.12;
        hero.style.setProperty("--ed-drift", `${drift.toFixed(1)}px`);
      }
      if (statement) {
        const rect = statement.getBoundingClientRect();
        // starts when the text enters the lower part of the screen, is finished when all of it is well inside
        fillWords(clamp01((viewport * 0.85 - rect.top) / (viewport * 0.45 + rect.height * 0.5)));
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      window.cancelAnimationFrame(frames.current);
      words.forEach((word) => {
        word.style.color = "";
      });
      hero?.style.removeProperty("--ed-drift");
    };
  }, [rootRef, locale]);
}
