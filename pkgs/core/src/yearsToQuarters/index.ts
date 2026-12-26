import type { float64 } from "@rattlescript/core";
import { quartersInYear } from "../constants/index.ts";

/**
 * @name yearsToQuarters
 * @category Conversion Helpers
 * @summary Convert years to quarters.
 *
 * @description
 * Convert a number of years to a full number of quarters.
 *
 * @param years - The number of years to be converted
 *
 * @returns The number of years converted in quarters
 *
 * @example
 * // Convert 2 years to quarters
 * const result = yearsToQuarters(2)
 * //=> 8
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(years)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(years >= 0, result >= 0) && implies(years <= 0, result <= 0)
 * @ensures exact: implies(Number.isInteger(years) && Math.abs(years) <= 2251799813685247, result === years * 4)
 */
export function yearsToQuarters(years: float64): float64 {
  return Math.trunc(years * quartersInYear);
}
