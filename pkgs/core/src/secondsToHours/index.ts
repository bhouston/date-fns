import type { int } from "@rattlescript/core";
import { secondsInHour } from "../constants/index.ts";

/**
 * @name secondsToHours
 * @category Conversion Helpers
 * @summary Convert seconds to hours.
 *
 * @description
 * Convert a number of seconds to a full number of hours.
 *
 * @param seconds - The number of seconds to be converted
 *
 * @returns The number of seconds converted in hours
 *
 * @example
 * // Convert 7200 seconds into hours
 * const result = secondsToHours(7200)
 * //=> 2
 *
 * @example
 * // It uses floor rounding:
 * const result = secondsToHours(7199)
 * //=> 1
 *
 * @ensures wholePart: Math.abs(result) * 3600 <= Math.abs(seconds) && Math.abs(seconds) - Math.abs(result) * 3600 < 3600
 * @ensures sign: implies(seconds >= 0, result >= 0) && implies(seconds <= 0, result <= 0)
 */
export function secondsToHours(seconds: int): int {
  const hours = seconds / secondsInHour;
  return Math.trunc(hours);
}
