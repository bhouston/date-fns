import type { float64 } from "@verifyscript/core";
import { monthsInQuarter } from "../constants/index.ts";

/**
 * @name quartersToMonths
 * @category Conversion Helpers
 * @summary Convert number of quarters to months.
 *
 * @description
 * Convert a number of quarters to a full number of months.
 *
 * @param quarters - The number of quarters to be converted
 *
 * @returns The number of quarters converted in months
 *
 * @example
 * // Convert 2 quarters to months
 * const result = quartersToMonths(2)
 * //=> 6
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(quarters)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(quarters >= 0, result >= 0) && implies(quarters <= 0, result <= 0)
 * @ensures exact: implies(Number.isInteger(quarters) && Math.abs(quarters) <= 3002399751580330, result === quarters * 3)
 */
export function quartersToMonths(quarters: float64): float64 {
  return Math.trunc(quarters * monthsInQuarter);
}
