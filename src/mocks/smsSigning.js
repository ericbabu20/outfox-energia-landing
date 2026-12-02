import { signupConfig } from "../config/signup.js";
import { wait } from "./wait.js";

/**
 * MOCK. Replace with a real SMS signing provider before going live.
 * No SMS is sent. The only valid code is `signupConfig.demoSmsCode`, and the
 * screen tells the tester what it is.
 */

export async function sendSmsCode(_phone) {
  await wait(signupConfig.smsDelayMs);
  return { sent: true };
}

export async function verifySmsCode(code) {
  await wait(signupConfig.smsVerifyDelayMs);
  return String(code).trim() === signupConfig.demoSmsCode;
}
