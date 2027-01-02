import type { int } from "@verifyscript/core";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link startOfQuarter} function options.
 */
export interface StartOfQuarterOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * @name startOfQuarter
 * @category Quarter Helpers
 * @summary Return the start of a year quarter for the given date.
 *
 * @description
 * Return the start of a year quarter for the given date.
 * The result will be in the local timezone.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The original date
 * @param options - The options
 *
 * @returns The start of a quarter
 *
 * @example
 * // The start of a quarter for 2 September 2014 11:55:00:
 * const result = startOfQuarter(new Date(2014, 8, 2, 11, 55, 0))
 * //=> Tue Jul 01 2014 00:00:00
 *
 * @fresh
 * @requires date instanceof Date && Math.abs(+date) <= 8.6e15
 * @ensures Number.isFinite(+result)
 */
export function startOfQuarter<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  options?: StartOfQuarterOptions<ResultDate> | undefined,
): ResultDate {
  const _date = toDate(date, options?.in);
  const currentMonth: int = _date.getMonth();
  const month: int = currentMonth - (currentMonth % 3);
  /** @assert month % 3 === 0 && month <= currentMonth && currentMonth < month + 3 */
  _date.setMonth(month, 1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}
