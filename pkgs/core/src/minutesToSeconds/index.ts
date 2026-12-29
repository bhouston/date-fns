import type { float64 } from "@verifyscript/core";
import { secondsInMinute } from "../constants/index.ts";

/**
 * @name minutesToSeconds
 * @category Conversion Helpers
 * @summary Convert minutes to seconds.
 *
 * @description
 * Convert a number of minutes to a full number of seconds.
 *
 * @param minutes - The number of minutes to be converted
 *
 * @returns The number of minutes converted in seconds
 *
 * @example
 * // Convert 2 minutes to seconds
 * const result = minutesToSeconds(2)
 * //=> 120
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(minutes)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(minutes >= 0, result >= 0) && implies(minutes <= 0, result <= 0)
 * @ensures exact: implies(Number.isInteger(minutes) && Math.abs(minutes) <= 150119987579016, result === minutes * 60)
 */
export function minutesToSeconds(minutes: float64): float64 {
  return Math.trunc(minutes * secondsInMinute);
}
