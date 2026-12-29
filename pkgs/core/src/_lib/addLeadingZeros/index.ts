import type { int, uint32 } from "@verifyscript/core";

/**
 * @requires targetLength <= 100
 * @ensures longEnough: result.length >= targetLength
 * @ensures sign: implies(number < 0, result.startsWith('-'))
 */
export function addLeadingZeros(number: int, targetLength: uint32): string {
  const sign = number < 0 ? "-" : "";
  const output = Math.abs(number).toString().padStart(targetLength, "0");
  return sign + output;
}
