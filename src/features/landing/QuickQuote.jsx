import { useId, useState } from "react";
import { provinces } from "../../config/spain";
import { trust } from "../../config/reviews";
import { ph } from "../../lib/dev";
import { fmt } from "../../lib/format";
import { validatePostcode } from "../signup/validation";
import { openFaq } from "./Faq";

/** Provinces with their own taxes (Canarias, Ceuta, Melilla): the illustrative prices do not apply as they are. */
const specialTaxCodes = new Set(["35", "38", "51", "52"]);

/** Postcode quote: what the visitor typed, the province it belongs to, and whether it is one of the special-tax areas. */
export function quoteFromPostcode(postcode) {
  const code = postcode.slice(0, 2);
  return {
    postcode,
    province: provinces.find((province) => province.code === code)?.name ?? "",
    islands: specialTaxCodes.has(code),
  };
}

/**
 * Hero quick quote, adapted from the UK postcode box: a postcode (5 digits, checked) and "Calcular mi precio".
 * Under it: "Usa tu CUPS" (opens the CUPS answer in the FAQ), "Empezar mi alta", and the trust line.
 * `onCalculate(quote)` is called with a valid postcode; the page then moves to the tariffs. Styles: features/hero/hero.css.
 * `showTrust={false}` leaves the trust line out (the second hero shows its own, outside the form).
 */
export function QuickQuote({ landing, signupHref, onCalculate, showTrust = true }) {
  const q = landing.quote;
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const errorId = useId();

  const submit = (event) => {
    event.preventDefault();
    const problem = validatePostcode(value);
    if (problem) {
      setError(problem === "required" ? q.errorRequired : q.errorFormat);
      document.getElementById("ox-postcode")?.focus();
      return;
    }
    setError("");
    onCalculate(quoteFromPostcode(value.trim()));
  };

  return (
    <form className="ox-quote" noValidate aria-label={q.formLabel} onSubmit={submit}>
      <div className="ox-quote-row">
        <div className="ox-quote-field">
          <label className="ox-vh" htmlFor="ox-postcode">
            {q.label}
          </label>
          <input
            id="ox-postcode"
            name="postcode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder={q.placeholder}
            value={value}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => {
              setValue(event.target.value.replace(/\D/g, "").slice(0, 5));
              if (error) setError("");
            }}
          />
        </div>
        <button type="submit" className="ox-quote-btn">
          {q.button}
        </button>
      </div>
      {error && (
        <p className="ox-quote-error" id={errorId} role="alert">
          {error}
        </p>
      )}
      <p className="ox-quote-links">
        <a
          href="#faq-cups"
          onClick={(event) => {
            if (openFaq("cups")) event.preventDefault();
          }}
        >
          {q.cupsLink}
        </a>
        <span aria-hidden="true"> · </span>
        <a href={signupHref}>{q.signupLink}</a>
      </p>
      {showTrust && (
        <p className="ox-quote-trust" {...ph("trust line: confirm the real UK customer count and Trustpilot score (src/config/reviews.js)")}>
          {fmt(q.trust, trust)}
        </p>
      )}
    </form>
  );
}
