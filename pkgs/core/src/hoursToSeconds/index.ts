import type { float64 } from "@verifyscript/core";
import { secondsInHour } from "../constants/index.ts";

/**
 * @name hoursToSeconds
 * @category Conversion Helpers
 * @summary Convert hours to seconds.
 *
 * @description
 * Convert a number of hours to a full number of seconds.
 *
 * @param hours - The number of hours to be converted
 *
 * @returns The number of hours converted in seconds
 *
 * @example
 * // Convert 2 hours to seconds:
 * const result = hoursToSeconds(2)
 * //=> 7200
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(hours)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(hours >= 0, result >= 0) && implies(hours <= 0, result <= 0)
 * @ensures exact: implies(Number.isInteger(hours) && Math.abs(hours) <= 2501999792983, result === hours * 3600)
 */
export function hoursToSeconds(hours: float64): float64 {
  return Math.trunc(hours * secondsInHour);
}
