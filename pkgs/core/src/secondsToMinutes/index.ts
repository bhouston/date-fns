import type { int } from "@verifyscript/core";
import { secondsInMinute } from "../constants/index.ts";

/**
 * @name secondsToMinutes
 * @category Conversion Helpers
 * @summary Convert seconds to minutes.
 *
 * @description
 * Convert a number of seconds to a full number of minutes.
 *
 * @param seconds - The number of seconds to be converted
 *
 * @returns The number of seconds converted in minutes
 *
 * @example
 * // Convert 120 seconds into minutes
 * const result = secondsToMinutes(120)
 * //=> 2
 *
 * @example
 * // It uses floor rounding:
 * const result = secondsToMinutes(119)
 * //=> 1
 *
 * @ensures wholePart: Math.abs(result) * 60 <= Math.abs(seconds) && Math.abs(seconds) - Math.abs(result) * 60 < 60
 * @ensures sign: implies(seconds >= 0, result >= 0) && implies(seconds <= 0, result <= 0)
 */
export function secondsToMinutes(seconds: int): int {
  const minutes = seconds / secondsInMinute;
  return Math.trunc(minutes);
}
