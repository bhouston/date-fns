import type { int } from "@rattlescript/core";
import { millisecondsInHour } from "../constants/index.ts";

/**
 * @name millisecondsToHours
 * @category Conversion Helpers
 * @summary Convert milliseconds to hours.
 *
 * @description
 * Convert a number of milliseconds to a full number of hours.
 *
 * @param milliseconds - The number of milliseconds to be converted
 *
 * @returns The number of milliseconds converted in hours
 *
 * @example
 * // Convert 7200000 milliseconds to hours:
 * const result = millisecondsToHours(7200000)
 * //=> 2
 *
 * @example
 * // It uses floor rounding:
 * const result = millisecondsToHours(7199999)
 * //=> 1
 *
 * @ensures wholePart: Math.abs(result) * 3600000 <= Math.abs(milliseconds) && Math.abs(milliseconds) - Math.abs(result) * 3600000 < 3600000
 * @ensures sign: implies(milliseconds >= 0, result >= 0) && implies(milliseconds <= 0, result <= 0)
 */
export function millisecondsToHours(milliseconds: int): int {
  const hours = milliseconds / millisecondsInHour;
  return Math.trunc(hours);
}
