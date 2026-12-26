import type { float64 } from "@rattlescript/core";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link getDay} function options.
 */
export interface GetDayOptions extends ContextOptions<Date> {}

/**
 * @name getDay
 * @category Weekday Helpers
 * @summary Get the day of the week of the given date.
 *
 * @description
 * Get the day of the week of the given date.
 *
 * @param date - The given date
 * @param options - The options
 *
 * @returns The day of week, 0 represents Sunday
 *
 * @example
 * // Which day of the week is 29 February 2012?
 * const result = getDay(new Date(2012, 1, 29))
 * //=> 3
 *
 * @ensures invalid: implies(date instanceof Date && Number.isNaN(+date), Number.isNaN(result))
 * @ensures valid: implies(date instanceof Date && Math.abs(+date) <= 8.6e15, !Number.isNaN(result))
 * @ensures range: Number.isNaN(result) || (Number.isInteger(result) && result >= 0 && result <= 6)
 */
export function getDay(
  date: DateArg<Date> & {},
  options?: GetDayOptions | undefined,
): float64 {
  return toDate(date, options?.in).getDay();
}
