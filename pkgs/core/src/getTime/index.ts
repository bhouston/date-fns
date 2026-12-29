import type { float64 } from "@verifyscript/core";
import { toDate } from "../toDate/index.ts";
import type { DateArg } from "../types.ts";

/**
 * @name getTime
 * @category Timestamp Helpers
 * @summary Get the milliseconds timestamp of the given date.
 *
 * @description
 * Get the milliseconds timestamp of the given date.
 *
 * @param date - The given date
 *
 * @returns The timestamp
 *
 * @example
 * // Get the timestamp of 29 February 2012 11:45:05.123:
 * const result = getTime(new Date(2012, 1, 29, 11, 45, 5, 123))
 * //=> 1330515905123
 *
 * @ensures date: implies(date instanceof Date, Object.is(result, +date))
 * @ensures number: implies(typeof date === 'number', Object.is(result, +new Date(date)))
 */
export function getTime(date: DateArg<Date> & {}): float64 {
  return +toDate(date);
}
