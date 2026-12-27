import { normalizeDate } from "../_lib/normalizeDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link isSameMonth} function options.
 */
export interface IsSameMonthOptions extends ContextOptions<Date> {}

/**
 * @name isSameMonth
 * @category Month Helpers
 * @summary Are the given dates in the same month (and year)?
 *
 * @description
 * Are the given dates in the same month (and year)?
 *
 * @param laterDate - The first date to check
 * @param earlierDate - The second date to check
 * @param options - An object with options
 *
 * @returns The dates are in the same month (and year)
 *
 * @example
 * // Are 2 September 2014 and 25 September 2014 in the same month?
 * const result = isSameMonth(new Date(2014, 8, 2), new Date(2014, 8, 25))
 * //=> true
 *
 * @example
 * // Are 2 September 2014 and 25 September 2015 in the same month?
 * const result = isSameMonth(new Date(2014, 8, 2), new Date(2015, 8, 25))
 * //=> false
 *
 * @ensures invalid: implies(laterDate instanceof Date && Number.isNaN(+laterDate), !result)
 * @ensures otherInvalid: implies(earlierDate instanceof Date && Number.isNaN(+earlierDate), !result)
 */
export function isSameMonth(
  laterDate: DateArg<Date> & {},
  earlierDate: DateArg<Date> & {},
  options?: IsSameMonthOptions | undefined,
): boolean {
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
  return (
    laterDate_.getFullYear() === earlierDate_.getFullYear() &&
    laterDate_.getMonth() === earlierDate_.getMonth()
  );
}
