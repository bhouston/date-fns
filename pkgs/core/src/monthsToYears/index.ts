import type { int } from "@verifyscript/core";
import { monthsInYear } from "../constants/index.ts";

/**
 * @name monthsToYears
 * @category Conversion Helpers
 * @summary Convert number of months to years.
 *
 * @description
 * Convert a number of months to a full number of years.
 *
 * @param months - The number of months to be converted
 *
 * @returns The number of months converted in years
 *
 * @example
 * // Convert 36 months to years:
 * const result = monthsToYears(36)
 * //=> 3
 *
 * // It uses floor rounding:
 * const result = monthsToYears(40)
 * //=> 3
 *
 * @ensures wholePart: Math.abs(result) * 12 <= Math.abs(months) && Math.abs(months) - Math.abs(result) * 12 < 12
 * @ensures sign: implies(months >= 0, result >= 0) && implies(months <= 0, result <= 0)
 */
export function monthsToYears(months: int): int {
  const years = months / monthsInYear;
  return Math.trunc(years);
}
