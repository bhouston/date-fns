import type { int } from "@rattlescript/core";
import { millisecondsInSecond } from "../constants/index.ts";

/**
 * @name millisecondsToSeconds
 * @category Conversion Helpers
 * @summary Convert milliseconds to seconds.
 *
 * @description
 * Convert a number of milliseconds to a full number of seconds.
 *
 * @param milliseconds - The number of milliseconds to be converted
 *
 * @returns The number of milliseconds converted in seconds
 *
 * @example
 * // Convert 1000 milliseconds to seconds:
 * const result = millisecondsToSeconds(1000)
 * //=> 1
 *
 * @example
 * // It uses floor rounding:
 * const result = millisecondsToSeconds(1999)
 * //=> 1
 *
 * @ensures wholePart: Math.abs(result) * 1000 <= Math.abs(milliseconds) && Math.abs(milliseconds) - Math.abs(result) * 1000 < 1000
 * @ensures sign: implies(milliseconds >= 0, result >= 0) && implies(milliseconds <= 0, result <= 0)
 */
export function millisecondsToSeconds(milliseconds: int): int {
  const seconds = milliseconds / millisecondsInSecond;
  return Math.trunc(seconds);
}
