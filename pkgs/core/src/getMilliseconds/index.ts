import type { float64 } from "@rattlescript/core";
import { toDate } from "../toDate/index.ts";
import type { DateArg } from "../types.ts";

/**
 * @name getMilliseconds
 * @category Millisecond Helpers
 * @summary Get the milliseconds of the given date.
 *
 * @description
 * Get the milliseconds of the given date.
 *
 * @param date - The given date
 *
 * @returns The milliseconds
 *
 * @example
 * // Get the milliseconds of 29 February 2012 11:45:05.123:
 * const result = getMilliseconds(new Date(2012, 1, 29, 11, 45, 5, 123))
 * //=> 123
 *
 * @ensures invalid: implies(date instanceof Date && Number.isNaN(+date), Number.isNaN(result))
 * @ensures valid: implies(date instanceof Date && Math.abs(+date) <= 8.6e15, !Number.isNaN(result))
 * @ensures range: Number.isNaN(result) || (Number.isInteger(result) && result >= 0 && result <= 999)
 */
export function getMilliseconds(date: DateArg<Date> & {}): float64 {
  return toDate(date).getMilliseconds();
}
