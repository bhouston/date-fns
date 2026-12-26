import type { float64 } from "@rattlescript/core";
import { toDate } from "../toDate/index.ts";
import type { DateArg } from "../types.ts";

/**
 * @name differenceInMilliseconds
 * @category Millisecond Helpers
 * @summary Get the number of milliseconds between the given dates.
 *
 * @description
 * Get the number of milliseconds between the given dates.
 *
 * @param laterDate - The later date
 * @param earlierDate - The earlier date
 *
 * @returns The number of milliseconds
 *
 * @example
 * // How many milliseconds are between
 * // 2 July 2014 12:30:20.600 and 2 July 2014 12:30:21.700?
 * const result = differenceInMilliseconds(
 *   new Date(2014, 6, 2, 12, 30, 21, 700),
 *   new Date(2014, 6, 2, 12, 30, 20, 600)
 * )
 * //=> 1100
 *
 * @ensures dates: implies(laterDate instanceof Date && earlierDate instanceof Date, Object.is(result, +laterDate - +earlierDate))
 * @ensures numbers: implies(typeof laterDate === 'number' && typeof earlierDate === 'number', Object.is(result, +new Date(laterDate) - +new Date(earlierDate)))
 */
export function differenceInMilliseconds(
  laterDate: DateArg<Date> & {},
  earlierDate: DateArg<Date> & {},
): float64 {
  return +toDate(laterDate) - +toDate(earlierDate);
}
