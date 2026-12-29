import type { int } from "@verifyscript/core";
import { monthsInQuarter } from "../constants/index.ts";

/**
 * @name monthsToQuarters
 * @category Conversion Helpers
 * @summary Convert number of months to quarters.
 *
 * @description
 * Convert a number of months to a full number of quarters.
 *
 * @param months - The number of months to be converted.
 *
 * @returns The number of months converted in quarters
 *
 * @example
 * // Convert 6 months to quarters:
 * const result = monthsToQuarters(6)
 * //=> 2
 *
 * @example
 * // It uses floor rounding:
 * const result = monthsToQuarters(7)
 * //=> 2
 *
 * @ensures wholePart: Math.abs(result) * 3 <= Math.abs(months) && Math.abs(months) - Math.abs(result) * 3 < 3
 * @ensures sign: implies(months >= 0, result >= 0) && implies(months <= 0, result <= 0)
 */
export function monthsToQuarters(months: int): int {
  const quarters = months / monthsInQuarter;
  return Math.trunc(quarters);
}
