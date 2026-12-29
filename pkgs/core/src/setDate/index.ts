import type { int } from "@verifyscript/core";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link setDate} function options.
 */
export interface SetDateOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * @name setDate
 * @category Day Helpers
 * @summary Set the day of the month to the given date.
 *
 * @description
 * Set the day of the month to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows using extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param dayOfMonth - The day of the month of the new date
 * @param options - The options
 *
 * @returns The new date with the day of the month set
 *
 * @example
 * // Set the 30th day of the month to 1 September 2014:
 * const result = setDate(new Date(2014, 8, 1), 30)
 * //=> Tue Sep 30 2014 00:00:00
 *
 * @fresh
 * @ensures invalid: implies(date instanceof Date && Number.isNaN(+date), Number.isNaN(+result))
 * @ensures from: implies(date instanceof Date && Math.abs(+date) <= 8.6e15 && dayOfMonth >= 1 && dayOfMonth <= 31, +result >= +date - 772 * 3600000)
 * @ensures to: implies(date instanceof Date && Math.abs(+date) <= 8.6e15 && dayOfMonth >= 1 && dayOfMonth <= 31, +result <= +date + 772 * 3600000)
 */
export function setDate<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  dayOfMonth: int,
  options?: SetDateOptions<ResultDate> | undefined,
): ResultDate {
  const _date = toDate(date, options?.in);
  _date.setDate(dayOfMonth);
  return _date;
}
