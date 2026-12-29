import type { float64 } from "@verifyscript/core";
import { minutesInHour } from "../constants/index.ts";

/**
 * @name hoursToMinutes
 * @category Conversion Helpers
 * @summary Convert hours to minutes.
 *
 * @description
 * Convert a number of hours to a full number of minutes.
 *
 * @param hours - number of hours to be converted
 *
 * @returns The number of hours converted in minutes
 *
 * @example
 * // Convert 2 hours to minutes:
 * const result = hoursToMinutes(2)
 * //=> 120
 *
 * @ensures nan: Number.isNaN(result) === Number.isNaN(hours)
 * @ensures whole: !Number.isFinite(result) || Number.isInteger(result)
 * @ensures sign: implies(hours >= 0, result >= 0) && implies(hours <= 0, result <= 0)
 * @ensures exact: implies(Number.isInteger(hours) && Math.abs(hours) <= 150119987579016, result === hours * 60)
 */
export function hoursToMinutes(hours: float64): float64 {
  return Math.trunc(hours * minutesInHour);
}
