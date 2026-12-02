import { createContext, useCallback, useContext, useMemo, useReducer } from "react";
import { signupConfig } from "../../config/signup.js";
import { defaultUsage, pricingAssumptions, tariffs, usageLevels } from "../../config/tariffs";
import { signupMessages } from "../../lib/i18n/signup.js";
import { estimateMonthly } from "./pricing.js";
import { knownPowerKw } from "./stepValidators.js";
import { parsePower, validatePower } from "./validation.js";

/**
 * Everything the customer types lives here, in memory only.
 * Nothing is written to localStorage, sessionStorage, cookies or the network:
 * reload the page and the journey starts again.
 */

export const TOTAL_STEPS = 5;
/** Numbers 0 to 4 are the five steps in the progress bar; 5 is the welcome screen. */
export const STEP = { home: 0, price: 1, details: 2, payment: 3, review: 4, welcome: 5 };

const emptyAddress = () => ({ roadType: "calle", roadName: "", number: "", floor: "", door: "", postcode: "", town: "", province: "" });

const initialDetails = () => ({
  docType: "dni",
  docNumber: "",
  name: "",
  surname1: "",
  surname2: "",
  birth: "",
  phone: "",
  email: "",
  isHolder: null,
});

const initialReview = () => ({
  docRead: false,
  consents: { age: false, privacy: false, terms: false, withdrawal: false, startEarly: false, marketing: false },
  smsSent: false,
  code: "",
});

function initialState() {
  return {
    step: STEP.home,
    /** Goes up on every move so the new screen knows to focus its heading. */
    navCount: 0,
    /** After "Editar" on the review screen, Continue jumps straight back to review. */
    returnToReview: false,
    exited: false,
    home: {
      /** "bill" | "cups" | "address" | null */
      method: null,
      /** "idle" | "reading" | "done" (only for the bill method) */
      billStatus: "idle",
      cups: "",
      address: emptyAddress(),
      /** The supply we found: { source, cups, distributor, accessTariff, currentPowerKw, address, kwhPerMonth }. */
      supply: null,
      bono: null,
      bonoAck: false,
    },
    usage: defaultUsage,
    /** Set when the usage came from a bill, so the price screen can say so. */
    usageFromBill: null,
    taxOn: true,
    tariffId: null,
    /** choice "keep": the power we know (or a usual one). "change": `custom`, typed by the customer. */
    power: { choice: "keep", custom: "" },
    details: initialDetails(),
    payment: { method: null, iban: "", holderConfirm: false, sepaAccept: false },
    review: initialReview(),
    contractNumber: "",
  };
}

function nearestUsage(kwh) {
  return Object.entries(usageLevels).reduce(
    (best, [id, level]) => (Math.abs(level.kwhPerMonth - kwh) < Math.abs(usageLevels[best].kwhPerMonth - kwh) ? id : best),
    defaultUsage,
  );
}

function moveTo(state, step) {
  return {
    ...state,
    step,
    navCount: state.navCount + 1,
    exited: false,
    returnToReview: step === STEP.review ? false : state.returnToReview,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case "patch":
      return { ...state, [action.slice]: { ...state[action.slice], ...action.patch } };
    case "patchDeep":
      return {
        ...state,
        [action.slice]: {
          ...state[action.slice],
          [action.key]: { ...state[action.slice][action.key], ...action.patch },
        },
      };
    case "set":
      return { ...state, [action.key]: action.value };
    case "next": {
      const target = state.returnToReview && state.step < STEP.review ? STEP.review : state.step + 1;
      return moveTo(state, target);
    }
    case "back": {
      const target = state.returnToReview ? STEP.review : Math.max(STEP.home, state.step - 1);
      return moveTo(state, target);
    }
    case "goTo":
      return moveTo(state, action.step);
    case "edit":
      // The summary document changes when the data does, so it has to be read and accepted again.
      return { ...moveTo(state, action.step), returnToReview: true, review: initialReview() };
    case "setMethod": {
      // Whatever was found with the previous method is dropped. A bill also filled in personal details: drop those too.
      const fromBill = state.home.supply?.source === "bill";
      return {
        ...state,
        home: { ...state.home, method: action.method, billStatus: "idle", supply: null },
        usageFromBill: null,
        power: { choice: "keep", custom: "" },
        details: fromBill ? initialDetails() : state.details,
        tariffId: null,
      };
    }
    case "billRead": {
      const { person, supply, kwhPerMonth } = action.data;
      return {
        ...state,
        home: {
          ...state.home,
          method: "bill",
          billStatus: "done",
          supply: {
            source: "bill",
            cups: supply.cups,
            distributor: supply.distributor,
            accessTariff: supply.accessTariff,
            currentPowerKw: supply.currentPowerKw,
            address: supply.address,
            kwhPerMonth,
          },
        },
        usage: nearestUsage(kwhPerMonth),
        usageFromBill: kwhPerMonth,
        details: { ...state.details, ...person },
        power: { choice: "keep", custom: "" },
      };
    }
    case "reset":
      return { ...initialState(), navCount: state.navCount + 1 };
    default:
      return state;
  }
}

const SignupContext = createContext(null);

/**
 * The power used for price estimates: what the customer chose, else what they have now, else what a home
 * with their usage usually has.
 */
export function resolvePower(state) {
  const known = knownPowerKw(state);
  if (state.power.choice === "change" && !validatePower(state.power.custom, signupConfig.powerRangeKw)) {
    const kw = parsePower(state.power.custom);
    return { kw, source: "chosen" };
  }
  if (known) return { kw: known, source: "current" };
  return { kw: signupConfig.typicalPowerKwByUsage[state.usage] ?? signupConfig.defaultPowerKw, source: "typical" };
}

export function SignupProvider({ locale, children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const copy = signupMessages[locale];

  const patch = useCallback((slice, value) => dispatch({ type: "patch", slice, patch: value }), []);
  const patchDeep = useCallback((slice, key, value) => dispatch({ type: "patchDeep", slice, key, patch: value }), []);
  const set = useCallback((key, value) => dispatch({ type: "set", key, value }), []);
  const next = useCallback(() => dispatch({ type: "next" }), []);
  const back = useCallback(() => dispatch({ type: "back" }), []);
  const goTo = useCallback((step) => dispatch({ type: "goTo", step }), []);
  const edit = useCallback((step) => dispatch({ type: "edit", step }), []);
  const setMethod = useCallback((method) => dispatch({ type: "setMethod", method }), []);
  const billRead = useCallback((data) => dispatch({ type: "billRead", data }), []);
  const reset = useCallback(() => dispatch({ type: "reset" }), []);

  const value = useMemo(() => {
    const power = resolvePower(state);
    const kwhPerMonth = usageLevels[state.usage].kwhPerMonth;
    const visibleTariffs = tariffs.slice(0, 3);
    return {
      state,
      locale,
      copy,
      patch,
      patchDeep,
      set,
      next,
      back,
      goTo,
      edit,
      setMethod,
      billRead,
      reset,
      power,
      kwhPerMonth,
      tariffs: visibleTariffs,
      selectedTariff: visibleTariffs.find((tariff) => tariff.id === state.tariffId) ?? null,
      /** All-in monthly estimate for a tariff, at the current power unless another is given (kW). */
      estimateFor: (tariff, kw = power.kw) =>
        estimateMonthly(tariff, { kwP1: kw, kwP2: kw, kwhPerMonth }, pricingAssumptions),
    };
  }, [state, locale, copy, patch, patchDeep, set, next, back, goTo, edit, setMethod, billRead, reset]);

  return <SignupContext.Provider value={value}>{children}</SignupContext.Provider>;
}

export function useSignup() {
  const value = useContext(SignupContext);
  if (!value) throw new Error("useSignup must be used inside <SignupProvider>");
  return value;
}
