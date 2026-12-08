import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { legalNoticePublishError } from "./src/config/legal.js";

function legalNoticePublishGuard() {
  return {
    name: "legal-notice-publish-guard",
    apply: "build",
    buildStart() {
      const error = legalNoticePublishError();
      if (error) throw new Error(error);
    },
  };
}

/**
 * Lets a stylesheet named "*.u.css" write sizes in "u", the unit of the editorial design:
 * `57u` becomes `calc(57 * var(--u))`, and `-86u` becomes `calc(-86 * var(--u))`.
 * (--u is defined in editorial.u.css: 1/1440 of the window width on desktop, 1/390 on a phone.)
 */
function uUnitCss() {
  return {
    name: "u-unit-css",
    enforce: "pre",
    transform(code, id) {
      if (!id.split("?")[0].endsWith(".u.css")) return null;
      return { code: code.replace(/(?<![\w.#-])(-?)(\d+(?:\.\d+)?)u(?![\w-])/g, "calc($1$2 * var(--u))"), map: null };
    },
  };
}

export default defineConfig({
  plugins: [react(), uUnitCss(), legalNoticePublishGuard()],
  server: { port: 4181, strictPort: true },
  preview: { port: 4182, strictPort: true },
});
