import type { int } from "@verifyscript/core";
import { quartersInYear } from "../constants/index.ts";

/**
 * @name quartersToYears
 * @category Conversion Helpers
 * @summary Convert number of quarters to years.
 *
 * @description
 * Convert a number of quarters to a full number of years.
 *
 * @param quarters - The number of quarters to be converted
 *
 * @returns The number of quarters converted in years
 *
 * @example
 * // Convert 8 quarters to years
 * const result = quartersToYears(8)
 * //=> 2
 *
 * @example
 * // It uses floor rounding:
 * const result = quartersToYears(11)
 * //=> 2
 *
 * @ensures wholePart: Math.abs(result) * 4 <= Math.abs(quarters) && Math.abs(quarters) - Math.abs(result) * 4 < 4
 * @ensures sign: implies(quarters >= 0, result >= 0) && implies(quarters <= 0, result <= 0)
 */
export function quartersToYears(quarters: int): int {
  const years = quarters / quartersInYear;
  return Math.trunc(years);
}
