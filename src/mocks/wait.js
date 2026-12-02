/** Pretend a request takes a while. The prototype makes no network calls. */
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
