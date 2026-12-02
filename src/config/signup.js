/**
 * Settings for the signup prototype (/contratar).
 * Prices live in src/config/tariffs.ts, wording in src/lib/i18n/signup.js.
 */
export const signupConfig = {
  /**
   * Who can open /contratar.
   *  - "preview-only": only addresses ending in ?preview=1 (the "Elegir tarifa" buttons add it); everyone
   *    else goes to the home page.
   *  - "url":          anyone who types the address.
   */
  access: "preview-only",

  /** Shown in the progress area. */
  estimatedMinutes: 5,

  /** Bill upload (mock). The file is never read or sent anywhere. */
  billAccept: ".pdf,.jpg,.jpeg,.png",
  billAcceptTypes: ["application/pdf", "image/jpeg", "image/png"],
  billMaxSizeMb: 10,
  billReadDelayMs: 2000,

  /** Mock look-ups. */
  cupsLookupDelayMs: 900,
  addressLookupDelayMs: 900,
  smsDelayMs: 800,
  smsVerifyDelayMs: 600,
  /** The only code the mock SMS signing accepts. It is shown on screen. */
  demoSmsCode: "123456",

  /** Contracted power. */
  powerRangeKw: { min: 1, max: 15 },
  commonPowersKw: [3.45, 4.6, 5.75, 6.9, 9.2],
  /**
   * What a home usually needs at each usage level (kW). When the contracted power is higher, the
   * price screen suggests lowering it. Illustrative: Commercial should confirm these before go-live.
   */
  typicalPowerKwByUsage: { bajo: 3.45, medio: 4.6, alto: 6.9 },

  /** Legal: replace with the real SEPA creditor identifier before going live. */
  sepaCreditorId: "ES00ZZZ00000000 (ejemplo)",
};
