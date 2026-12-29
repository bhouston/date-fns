import type { int } from "@verifyscript/core";
import { minutesInHour } from "../constants/index.ts";

/**
 * @name minutesToHours
 * @category Conversion Helpers
 * @summary Convert minutes to hours.
 *
 * @description
 * Convert a number of minutes to a full number of hours.
 *
 * @param minutes - The number of minutes to be converted
 *
 * @returns The number of minutes converted in hours
 *
 * @example
 * // Convert 140 minutes to hours:
 * const result = minutesToHours(120)
 * //=> 2
 *
 * @example
 * // It uses floor rounding:
 * const result = minutesToHours(179)
 * //=> 2
 *
 * @ensures wholePart: Math.abs(result) * 60 <= Math.abs(minutes) && Math.abs(minutes) - Math.abs(result) * 60 < 60
 * @ensures sign: implies(minutes >= 0, result >= 0) && implies(minutes <= 0, result <= 0)
 */
export function minutesToHours(minutes: int): int {
  const hours = minutes / minutesInHour;
  return Math.trunc(hours);
}
