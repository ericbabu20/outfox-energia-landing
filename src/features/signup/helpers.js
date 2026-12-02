import { signupConfig } from "../../config/signup.js";
import { provinces, roadTypes } from "../../config/spain.js";
import { fmt, formatDate, formatNumber } from "./format.js";
import { normalizeId, normalizePhone } from "./validation.js";

/** Plain-language text for an error code, or undefined when there is no error. */
export function errorMessage(copy, code) {
  if (!code) return undefined;
  return fmt(copy.errors[code] ?? code, { ...signupConfig.powerRangeKw, size: signupConfig.billMaxSizeMb });
}

/** "Calle Mayor 12, 3º B, 28013 Madrid (Madrid)" */
export function addressLine(address, copy, locale) {
  const road = roadTypes.find((type) => type.id === address.roadType);
  const province = provinces.find((item) => item.code === address.province);
  const floor = address.floor.trim() ? `, ${address.floor.trim()}º` : "";
  const door = address.door.trim() ? ` ${address.door.trim()}` : "";
  return fmt(copy.review.addressValue, {
    road: road?.es ?? "",
    name: address.roadName.trim(),
    number: address.number.trim(),
    floor,
    door,
    postcode: address.postcode.trim(),
    town: address.town.trim(),
    province: province?.name ?? "",
  }).replace(/\s+,/g, ",");
}

/** "+34 6•• ••• •78" */
export function maskPhone(raw) {
  const digits = normalizePhone(raw);
  if (digits.length !== 9) return digits;
  return `+34 ${digits[0]}•• ••• •${digits.slice(-2)}`;
}

export function fullName(about) {
  return [about.name, about.surname1, about.surname2].map((part) => part.trim()).filter(Boolean).join(" ");
}

export function documentLine(about, copy) {
  return `${copy.details.docTypes[about.docType]} ${normalizeId(about.docNumber)}`;
}

export function powerText(kw, locale) {
  return formatNumber(kw, locale);
}

export { formatDate };
