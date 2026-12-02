/** MOCK. A real contract number will come from the back-office system. */
export function createContractNumber() {
  const digits = String(Math.floor(Math.random() * 1_000_000)).padStart(6, "0");
  return `OUT-PROTO-${digits}`;
}
