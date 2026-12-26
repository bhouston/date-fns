import type { float64 } from "@rattlescript/core";
import { millisecondsInHour } from "../constants/index.ts";

/**
 * @name hoursToMilliseconds
 * @category  Conversion Helpers
 * @summary Convert hours to milliseconds.
 *
 * @description
 * Convert a number of hours to a full number of milliseconds.
 *
 * @param hours - number of hours to be converted
 *
 * @returns The number of hours converted to milliseconds
 *
 * @example
 * // Convert 2 hours to milliseconds:
 * const result = hoursToMilliseconds(2)
 * //=> 7200000
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(hours)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(hours >= 0, result >= 0) && implies(hours <= 0, result <= 0)
 */
export function hoursToMilliseconds(hours: float64): float64 {
  return Math.trunc(hours * millisecondsInHour);
}
