import { normalizeDate } from "../_lib/normalizeDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link differenceInCalendarYears} function options.
 */
export interface DifferenceInCalendarYearsOptions extends ContextOptions<Date> {}

/**
 * @name differenceInCalendarYears
 * @category Year Helpers
 * @summary Get the number of calendar years between the given dates.
 *
 * @description
 * Get the number of calendar years between the given dates.
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 * @param options - An object with options

 * @returns The number of calendar years
 *
 * @example
 * // How many calendar years are between 31 December 2013 and 11 February 2015?
 * const result = differenceInCalendarYears(
 *   new Date(2015, 1, 11),
 *   new Date(2013, 11, 31)
 * );
 * //=> 2
 *
 * @ensures invalid: implies(laterDate instanceof Date && Number.isNaN(+laterDate), Number.isNaN(result))
 * @ensures otherInvalid: implies(earlierDate instanceof Date && Number.isNaN(+earlierDate), Number.isNaN(result))
 * @ensures valid: implies(laterDate instanceof Date && earlierDate instanceof Date && Math.abs(+laterDate) <= 8.6e15 && Math.abs(+earlierDate) <= 8.6e15, !Number.isNaN(result))
 * @ensures range: Number.isNaN(result) || (Number.isInteger(result) && Math.abs(result) <= 547582)
 */
export function differenceInCalendarYears(
  laterDate: DateArg<Date> & {},
  earlierDate: DateArg<Date> & {},
  options?: DifferenceInCalendarYearsOptions | undefined,
): number {
  const laterDate_ = normalizeDate(
    options?.in,
    laterDate,
    earlierDate,
    laterDate,
  );
  const earlierDate_ = normalizeDate(
    options?.in,
    laterDate,
    earlierDate,
    earlierDate,
  );
  return laterDate_.getFullYear() - earlierDate_.getFullYear();
}
