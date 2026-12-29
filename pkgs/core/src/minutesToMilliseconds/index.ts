import type { float64 } from "@verifyscript/core";
import { millisecondsInMinute } from "../constants/index.ts";

/**
 * @name minutesToMilliseconds
 * @category Conversion Helpers
 * @summary Convert minutes to milliseconds.
 *
 * @description
 * Convert a number of minutes to a full number of milliseconds.
 *
 * @param minutes - The number of minutes to be converted
 *
 * @returns The number of minutes converted in milliseconds
 *
 * @example
 * // Convert 2 minutes to milliseconds
 * const result = minutesToMilliseconds(2)
 * //=> 120000
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(minutes)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(minutes >= 0, result >= 0) && implies(minutes <= 0, result <= 0)
 */
export function minutesToMilliseconds(minutes: float64): float64 {
  return Math.trunc(minutes * millisecondsInMinute);
}
