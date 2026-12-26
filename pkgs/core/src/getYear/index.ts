import type { float64 } from "@rattlescript/core";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link getYear} function options.
 */
export interface GetYearOptions extends ContextOptions<Date> {}

/**
 * @name getYear
 * @category Year Helpers
 * @summary Get the year of the given date.
 *
 * @description
 * Get the year of the given date.
 *
 * @param date - The given date
 * @param options - An object with options
 *
 * @returns The year
 *
 * @example
 * // Which year is 2 July 2014?
 * const result = getYear(new Date(2014, 6, 2))
 * //=> 2014
 *
 * @ensures invalid: implies(date instanceof Date && Number.isNaN(+date), Number.isNaN(result))
 * @ensures valid: implies(date instanceof Date && Math.abs(+date) <= 8.6e15, !Number.isNaN(result))
 * @ensures range: Number.isNaN(result) || (Number.isInteger(result) && result >= -271822 && result <= 275760)
 */
export function getYear(
  date: DateArg<Date> & {},
  options?: GetYearOptions | undefined,
): float64 {
  return toDate(date, options?.in).getFullYear();
}
