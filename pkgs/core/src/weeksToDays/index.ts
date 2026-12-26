import type { float64 } from "@rattlescript/core";
import { daysInWeek } from "../constants/index.ts";

/**
 * @name weeksToDays
 * @category Conversion Helpers
 * @summary Convert weeks to days.
 *
 * @description
 * Convert a number of weeks to a full number of days.
 *
 * @param weeks - The number of weeks to be converted
 *
 * @returns The number of weeks converted in days
 *
 * @example
 * // Convert 2 weeks into days
 * const result = weeksToDays(2)
 * //=> 14
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(weeks)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(weeks >= 0, result >= 0) && implies(weeks <= 0, result <= 0)
 * @ensures exact: implies(Number.isInteger(weeks) && Math.abs(weeks) <= 1286742750677284, result === weeks * 7)
 */
export function weeksToDays(weeks: float64): float64 {
  return Math.trunc(weeks * daysInWeek);
}
