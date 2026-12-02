import { useState } from "react";

/**
 * Per-step error handling.
 *
 * `errors` is an object of { fieldId: errorCode } for the step as it stands
 * right now. An error is only shown once the customer has left that field
 * or has pressed Continue, so nobody is told off before they have typed.
 */
export function useStepForm(errors) {
  const [attempts, setAttempts] = useState(0);
  const [touched, setTouched] = useState({});

  return {
    attempts,
    /** The error to show under a field, or undefined. */
    shown: (id) => (errors[id] && (attempts > 0 || touched[id]) ? errors[id] : undefined),
    touch: (id) => setTouched((current) => (current[id] ? current : { ...current, [id]: true })),
    /** Call when Continue is pressed. Returns true when the step is valid. */
    attempt: () => {
      setAttempts((count) => count + 1);
      return Object.keys(errors).length === 0;
    },
    /** Errors for the summary at the top: only after Continue was pressed. */
    summary: attempts > 0 ? Object.entries(errors) : [],
  };
}
