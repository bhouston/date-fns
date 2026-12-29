import type { float64 } from "@verifyscript/core";
import { daysInYear } from "../constants/index.ts";

/**
 * @name yearsToDays
 * @category Conversion Helpers
 * @summary Convert years to days.
 *
 * @description
 * Convert a number of years to a full number of days.
 *
 * @param years - The number of years to be converted
 *
 * @returns The number of years converted in days
 *
 * @example
 * // Convert 2 years into days
 * const result = yearsToDays(2)
 * //=> 730
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(years)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(years >= 0, result >= 0) && implies(years <= 0, result <= 0)
 */
export function yearsToDays(years: float64): float64 {
  return Math.trunc(years * daysInYear);
}
