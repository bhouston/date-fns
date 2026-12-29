import type { int } from "@verifyscript/core";
import { daysInWeek } from "../constants/index.ts";

/**
 * @name daysToWeeks
 * @category Conversion Helpers
 * @summary Convert days to weeks.
 *
 * @description
 * Convert a number of days to a full number of weeks.
 *
 * @param days - The number of days to be converted
 *
 * @returns The number of days converted in weeks
 *
 * @example
 * // Convert 14 days to weeks:
 * const result = daysToWeeks(14)
 * //=> 2
 *
 * @example
 * // It uses trunc rounding:
 * const result = daysToWeeks(13)
 * //=> 1
 *
 * @ensures wholePart: Math.abs(result) * 7 <= Math.abs(days) && Math.abs(days) - Math.abs(result) * 7 < 7
 * @ensures sign: implies(days >= 0, result >= 0) && implies(days <= 0, result <= 0)
 */
export function daysToWeeks(days: int): int {
  const result = Math.trunc(days / daysInWeek);
  // Prevent negative zero
  return result === 0 ? 0 : result;
}
