import { signupConfig } from "../../config/signup.js";
import {
  validateBirthDate,
  validateCups,
  validateDocument,
  validateEmail,
  validateIban,
  validateMobile,
  validateName,
  validatePostcode,
  validatePower,
  validateRequired,
  validateSmsCode,
} from "./validation.js";

/**
 * One validator per step. Each returns { fieldId: errorCode }, in the order
 * the fields appear on screen (that is the order of the error summary).
 * An empty object means the step is fine.
 */

const collect = (pairs) => {
  const errors = {};
  for (const [id, code] of pairs) if (code) errors[id] = code;
  return errors;
};

/** The customer's current contracted power, if we know it (from the bill or a look-up). */
export function knownPowerKw(state) {
  return state.home.supply?.currentPowerKw ?? null;
}

/** Step 1: which home, and the bono social question. */
export function validateHome(state) {
  const { home } = state;
  const pairs = [["supplyMethod", home.method ? null : "supplyMethodRequired"]];

  if (home.method === "bill") {
    pairs.push(["supply", home.supply ? null : "billRequired"]);
  } else if (home.method === "cups") {
    const cupsError = validateCups(home.cups);
    pairs.push(["cups", cupsError ?? (home.supply ? null : "cupsLookupRequired")]);
  } else if (home.method === "address") {
    const address = home.address;
    pairs.push(
      ["roadName", validateRequired(address.roadName)],
      ["number", validateRequired(address.number)],
      ["postcode", validatePostcode(address.postcode, address.province)],
      ["town", validateRequired(address.town)],
      ["province", validateRequired(address.province)],
      ["supply", home.supply ? null : "supplyRequired"],
    );
  }

  if (home.bono === null) pairs.push(["bono", "choose"]);
  else if (home.bono === true && !home.bonoAck) pairs.push(["bonoAck", "bonoAck"]);

  return collect(pairs);
}

/** Step 2: a tariff, and a valid power if the customer is changing it. */
export function validatePrice(state) {
  const pairs = [["tariffId", state.tariffId ? null : "tariffRequired"]];
  if (state.power.choice === "change") pairs.push(["powerKw", validatePower(state.power.custom, signupConfig.powerRangeKw)]);
  return collect(pairs);
}

/** Step 3: who is signing, and whether they hold the current contract. */
export function validateDetails(state) {
  const details = state.details;
  return collect([
    ["docNumber", validateDocument(details.docType, details.docNumber)],
    ["name", validateName(details.name)],
    ["surname1", validateName(details.surname1)],
    ["surname2", validateName(details.surname2, { required: false })],
    ["birth", validateBirthDate(details.birth)],
    ["phone", validateMobile(details.phone)],
    ["email", validateEmail(details.email)],
    ["isHolder", details.isHolder === null ? "choose" : null],
  ]);
}

export function validatePayment(state) {
  const payment = state.payment;
  if (!payment.method) return { method: "choose" };
  if (payment.method === "transfer") return {};
  return collect([
    ["iban", validateIban(payment.iban)],
    ["holderConfirm", payment.holderConfirm ? null : "holderConfirm"],
    ["sepaAccept", payment.sepaAccept ? null : "sepaAccept"],
  ]);
}

/** `codeWrong`: the mock SMS service rejected the last code the customer entered. */
export function validateReview(state, { codeWrong = false } = {}) {
  const { docRead, consents, smsSent, code } = state.review;
  if (!docRead) return { docRead: "documentNotRead" };
  return collect([
    ["consentAge", consents.age ? null : "consentRequired"],
    ["consentPrivacy", consents.privacy ? null : "consentRequired"],
    ["consentTerms", consents.terms ? null : "consentRequired"],
    ["consentWithdrawal", consents.withdrawal ? null : "consentRequired"],
    ["sms", smsSent ? null : "smsNotSent"],
    ["code", smsSent ? (validateSmsCode(code) ?? (codeWrong ? "codeWrong" : null)) : null],
  ]);
}
