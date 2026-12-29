import type { float64 } from "@verifyscript/core";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link getDate} function options.
 */
export interface GetDateOptions extends ContextOptions<Date> {}

/**
 * @name getDate
 * @category Day Helpers
 * @summary Get the day of the month of the given date.
 *
 * @description
 * Get the day of the month of the given date.
 *
 * @param date - The given date
 * @param options - An object with options.
 *
 * @returns The day of month
 *
 * @example
 * // Which day of the month is 29 February 2012?
 * const result = getDate(new Date(2012, 1, 29))
 * //=> 29
 *
 * @ensures invalid: implies(date instanceof Date && Number.isNaN(+date), Number.isNaN(result))
 * @ensures valid: implies(date instanceof Date && Math.abs(+date) <= 8.6e15, !Number.isNaN(result))
 * @ensures range: Number.isNaN(result) || (Number.isInteger(result) && result >= 1 && result <= 31)
 */
export function getDate(
  date: DateArg<Date> & {},
  options?: GetDateOptions | undefined,
): float64 {
  return toDate(date, options?.in).getDate();
}
