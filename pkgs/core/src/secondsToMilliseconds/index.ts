import type { float64 } from "@verifyscript/core";
import { millisecondsInSecond } from "../constants/index.ts";

/**
 * @name secondsToMilliseconds
 * @category Conversion Helpers
 * @summary Convert seconds to milliseconds.
 *
 * @description
 * Convert a number of seconds to a full number of milliseconds.
 *
 * @param seconds - The number of seconds to be converted
 *
 * @returns The number of seconds converted in milliseconds
 *
 * @example
 * // Convert 2 seconds into milliseconds
 * const result = secondsToMilliseconds(2)
 * //=> 2000
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(seconds)
 * @ensures sign: implies(seconds >= 0, result >= 0) && implies(seconds <= 0, result <= 0)
 * @ensures notSmaller: Number.isNaN(seconds) || Math.abs(result) >= Math.abs(seconds)
 * @ensures exact: implies(Number.isInteger(seconds) && Math.abs(seconds) <= 9007199254740, result === seconds * 1000)
 */
export function secondsToMilliseconds(seconds: float64): float64 {
  return seconds * millisecondsInSecond;
}
