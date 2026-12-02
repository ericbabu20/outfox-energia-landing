/**
 * Pure field validators for the signup prototype.
 *
 * Every validator returns `null` when the value is fine, or an error code.
 * The codes are turned into plain-language text by `copy.errors[code]` in
 * src/lib/i18n/signup.js, so this file never contains user-facing wording.
 */

/** Letter table used by the Spanish DNI/NIE check letter and by the CUPS control letters. */
const CHECK_LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";

/** Upper-case a Spanish identifier and drop spaces, dots and hyphens. */
export function normalizeId(value) {
  return String(value ?? "").toUpperCase().replace(/[\s.-]/g, "");
}

export function dniLetter(digits) {
  return CHECK_LETTERS[Number(digits) % 23];
}

/** @param {"dni" | "nie" | "passport"} type */
export function validateDocument(type, raw) {
  const value = normalizeId(raw);
  if (!value) return "required";

  if (type === "dni") {
    if (!/^\d{8}[A-Z]$/.test(value)) return "dniFormat";
    return dniLetter(value.slice(0, 8)) === value[8] ? null : "dniLetter";
  }

  if (type === "nie") {
    if (!/^[XYZ]\d{7}[A-Z]$/.test(value)) return "nieFormat";
    const digits = `${"XYZ".indexOf(value[0])}${value.slice(1, 8)}`;
    return dniLetter(digits) === value[8] ? null : "nieLetter";
  }

  return /^[A-Z0-9]{6,9}$/.test(value) ? null : "passportFormat";
}

export function validateName(raw, { required = true } = {}) {
  const value = String(raw ?? "").trim();
  if (!value) return required ? "required" : null;
  return /^\p{L}[\p{L}\s'.-]*$/u.test(value) && value.length >= 2 ? null : "nameFormat";
}

/** ISO date from an `<input type="date">`: YYYY-MM-DD. */
export function validateBirthDate(iso, today = new Date()) {
  if (!iso) return "required";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return "dateFormat";
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  const real = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  if (!real || year < 1900) return "dateFormat";
  if (date > today) return "dateFuture";
  if (new Date(year + 18, month - 1, day) > today) return "underage";
  return null;
}

/** Latest birth date that is still 18 or older, as YYYY-MM-DD (for the date input's `max`). */
export function latestAdultBirthDate(today = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${today.getFullYear() - 18}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
}

export function normalizePhone(raw) {
  return String(raw ?? "").replace(/[\s.()-]/g, "").replace(/^(\+34|0034)/, "");
}

/** Spanish mobile: 9 digits starting with 6 or 7 (optional +34 prefix). */
export function validateMobile(raw) {
  const value = normalizePhone(raw);
  if (!value) return "required";
  return /^[67]\d{8}$/.test(value) ? null : "phoneFormat";
}

export function validateEmail(raw) {
  const value = String(raw ?? "").trim();
  if (!value) return "required";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? null : "emailFormat";
}

/** The two control letters that close a CUPS, from its 16 digits. */
export function cupsControl(digits16) {
  const remainder = Number(BigInt(digits16) % 529n);
  return CHECK_LETTERS[Math.floor(remainder / 23)] + CHECK_LETTERS[remainder % 23];
}

/** ES + 16 digits + 2 control letters (20 characters), optionally + digit + letter (22). */
export function validateCups(raw) {
  const value = normalizeId(raw);
  if (!value) return "required";
  const match = /^ES(\d{16})([A-Z]{2})(\d[FPCRXYZ])?$/.exec(value);
  if (!match) return "cupsFormat";
  return cupsControl(match[1]) === match[2] ? null : "cupsControl";
}

export function normalizeIban(raw) {
  return String(raw ?? "").toUpperCase().replace(/\s/g, "");
}

function ibanRemainder(iban) {
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const char of rearranged) {
    const digits = char >= "A" ? String(char.charCodeAt(0) - 55) : char;
    for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder;
}

/** Spanish IBAN only for now: ES + 22 digits, mod-97 check. */
export function validateIban(raw) {
  const value = normalizeIban(raw);
  if (!value) return "required";
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(value)) return "ibanFormat";
  if (!value.startsWith("ES")) return "ibanCountry";
  if (!/^ES\d{22}$/.test(value)) return "ibanLength";
  return ibanRemainder(value) === 1 ? null : "ibanChecksum";
}

/** Group an IBAN in blocks of four for display. */
export function formatIban(raw) {
  return normalizeIban(raw).replace(/(.{4})/g, "$1 ").trim();
}

/** Hide all but the last four characters of an IBAN. */
export function maskIban(raw) {
  const value = normalizeIban(raw);
  if (value.length < 8) return value;
  return formatIban(`${value.slice(0, 4)}${"•".repeat(value.length - 8)}${value.slice(-4)}`);
}

/** Province code of a Spanish postcode (the first two digits). */
export function validatePostcode(raw, provinceCode) {
  const value = String(raw ?? "").trim();
  if (!value) return "required";
  if (!/^\d{5}$/.test(value)) return "postcodeFormat";
  const prefix = Number(value.slice(0, 2));
  if (prefix < 1 || prefix > 52) return "postcodeFormat";
  if (provinceCode && value.slice(0, 2) !== provinceCode) return "postcodeProvince";
  return null;
}

/** Accepts "4,6" and "4.6". Returns NaN when it is not a number. */
export function parsePower(raw) {
  const value = String(raw ?? "").trim().replace(",", ".");
  if (!value || !/^\d+(\.\d+)?$/.test(value)) return Number.NaN;
  return Number(value);
}

export function validatePower(raw, { min, max }) {
  if (!String(raw ?? "").trim()) return "required";
  const value = parsePower(raw);
  if (Number.isNaN(value)) return "powerNumber";
  return value < min || value > max ? "powerRange" : null;
}

export function validateRequired(raw) {
  return String(raw ?? "").trim() ? null : "required";
}

export function validateSmsCode(raw) {
  const value = String(raw ?? "").trim();
  if (!value) return "required";
  return /^\d{6}$/.test(value) ? null : "codeFormat";
}
