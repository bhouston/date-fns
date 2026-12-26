import type { float64 } from "@rattlescript/core";
import { monthsInYear } from "../constants/index.ts";

/**
 * @name yearsToMonths
 * @category Conversion Helpers
 * @summary Convert years to months.
 *
 * @description
 * Convert a number of years to a full number of months.
 *
 * @param years - The number of years to be converted
 *
 * @returns The number of years converted in months
 *
 * @example
 * // Convert 2 years into months
 * const result = yearsToMonths(2)
 * //=> 24
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(years)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(years >= 0, result >= 0) && implies(years <= 0, result <= 0)
 * @ensures exact: implies(Number.isInteger(years) && Math.abs(years) <= 750599937895082, result === years * 12)
 */
export function yearsToMonths(years: float64): float64 {
  return Math.trunc(years * monthsInYear);
}
