import { useLayoutEffect } from "react";

export function usePageShell(page, locale) {
  useLayoutEffect(() => {
    const { body, documentElement } = document;
    body.dataset.page = page;
    body.dataset.locale = locale;
    body.classList.toggle("legal", page !== "home");
    documentElement.lang = locale;
    // Only the home page plays the entrance animation. Without this, elements
    // that wait for it (like the language toggle) stay invisible on other pages.
    if (page !== "home") documentElement.classList.remove("motion");

    // The home page now scrolls (hero, then the sections below it); only sideways overflow is hidden.
    body.style.overflowX = page === "home" ? "hidden" : "";
    body.style.overflowY = "auto";
    return () => {
      body.style.overflowX = "";
      body.style.overflowY = "";
    };
  }, [page, locale]);
}

export function setMeta(selector, content) {
  document.querySelector(selector)?.setAttribute("content", content);
}
