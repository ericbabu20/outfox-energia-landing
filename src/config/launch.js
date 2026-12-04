// TODO: confirm launch window with management
export const launchWindowEs = "";
export const launchWindowEn = "";

/**
 * Are the "Contratar" buttons live? true: they open the signup journey (/contratar), which is still a PROTOTYPE that
 * sends nothing. false: they show a quiet "Próximamente" button. Addresses with ?preview=1 always get the live button.
 */
export const signupLive = true;

/** The app: is it in the Spanish stores yet? false: "Próximamente" and the email waitlist. PLACEHOLDER: confirm. */
export const appAvailableInSpain = false;
/** Does the waitlist form really save the email? false: it says so ("Prototipo"). Needs a backend and a privacy notice. */
export const waitlistLive = false;
