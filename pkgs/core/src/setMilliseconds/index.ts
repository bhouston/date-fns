import type { int } from "@verifyscript/core";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link setMilliseconds} function options.
 */
export interface SetMillisecondsOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * @name setMilliseconds
 * @category Millisecond Helpers
 * @summary Set the milliseconds to the given date.
 *
 * @description
 * Set the milliseconds to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param milliseconds - The milliseconds of the new date
 * @param options - The options
 *
 * @returns The new date with the milliseconds set
 *
 * @example
 * // Set 300 milliseconds to 1 September 2014 11:30:40.500:
 * const result = setMilliseconds(new Date(2014, 8, 1, 11, 30, 40, 500), 300)
 * //=> Mon Sep 01 2014 11:30:40.300
 *
 * @fresh
 * @ensures invalid: implies(date instanceof Date && Number.isNaN(+date), Number.isNaN(+result))
 * @ensures from: implies(date instanceof Date && Math.abs(+date) <= 8.6e15 && milliseconds >= 0 && milliseconds <= 999, +result >= +date - 53 * 3600000)
 * @ensures to: implies(date instanceof Date && Math.abs(+date) <= 8.6e15 && milliseconds >= 0 && milliseconds <= 999, +result <= +date + 53 * 3600000)
 */
export function setMilliseconds<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  milliseconds: int,
  options?: SetMillisecondsOptions<ResultDate> | undefined,
): ResultDate {
  const _date = toDate(date, options?.in);
  _date.setMilliseconds(milliseconds);
  return _date;
}
