import type { float64 } from "@verifyscript/core";
import { toDate } from "../toDate/index.ts";
import type { DateArg } from "../types.ts";

/**
 * @name getUnixTime
 * @category Timestamp Helpers
 * @summary Get the seconds timestamp of the given date.
 *
 * @description
 * Get the seconds timestamp of the given date.
 *
 * @param date - The given date
 *
 * @returns The timestamp
 *
 * @example
 * // Get the timestamp of 29 February 2012 11:45:05 CET:
 * const result = getUnixTime(new Date(2012, 1, 29, 11, 45, 5))
 * //=> 1330512305
 *
 * @ensures date: implies(date instanceof Date, Object.is(result, Math.trunc(+date / 1000)))
 * @ensures number: implies(typeof date === 'number', Object.is(result, Math.trunc(+new Date(date) / 1000)))
 */
export function getUnixTime(date: DateArg<Date> & {}): float64 {
  return Math.trunc(+toDate(date) / 1000);
}
