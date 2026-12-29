import type { int } from "@verifyscript/core";
import { millisecondsInMinute } from "../constants/index.ts";

/**
 * @name millisecondsToMinutes
 * @category Conversion Helpers
 * @summary Convert milliseconds to minutes.
 *
 * @description
 * Convert a number of milliseconds to a full number of minutes.
 *
 * @param milliseconds - The number of milliseconds to be converted
 *
 * @returns The number of milliseconds converted in minutes
 *
 * @example
 * // Convert 60000 milliseconds to minutes:
 * const result = millisecondsToMinutes(60000)
 * //=> 1
 *
 * @example
 * // It uses floor rounding:
 * const result = millisecondsToMinutes(119999)
 * //=> 1
 *
 * @ensures wholePart: Math.abs(result) * 60000 <= Math.abs(milliseconds) && Math.abs(milliseconds) - Math.abs(result) * 60000 < 60000
 * @ensures sign: implies(milliseconds >= 0, result >= 0) && implies(milliseconds <= 0, result <= 0)
 */
export function millisecondsToMinutes(milliseconds: int): int {
  const minutes = milliseconds / millisecondsInMinute;
  return Math.trunc(minutes);
}
