export function privacyHref(locale) {
  return locale === "en" ? "/en/privacy" : "/es/privacidad";
}

export function legalNoticeHref(locale) {
  return locale === "en" ? "/en/legal-notice" : "/es/aviso-legal";
}

/** The home page, keeping ?preview=1 so the "Elegir tarifa" buttons are still there. */
export function homePreviewHref(locale) {
  return locale === "en" ? "/?preview=1&lang=en" : "/?preview=1";
}

/** The signup prototype. Only opens with ?preview=1 (see src/config/signup.js). */
export function signupPreviewHref(locale) {
  return locale === "en" ? "/contratar?preview=1&lang=en" : "/contratar?preview=1";
}

export function homeHref(locale) {
  return locale === "en" ? "/?lang=en" : "/";
}
