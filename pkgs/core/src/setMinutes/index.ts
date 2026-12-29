import type { int } from "@verifyscript/core";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link setMinutes} function options.
 */
export interface SetMinutesOptions<
  DateType extends Date = Date,
> extends ContextOptions<DateType> {}

/**
 * @name setMinutes
 * @category Minute Helpers
 * @summary Set the minutes to the given date.
 *
 * @description
 * Set the minutes to the given date.
 *
 * @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows using extensions like [`UTCDate`](https://github.com/date-fns/utc).
 * @typeParam ResultDate - The result `Date` type, returned from the context function, or inferred from the arguments.
 *
 * @param date - The date to be changed
 * @param minutes - The minutes of the new date
 * @param options - An object with options
 *
 * @returns The new date with the minutes set
 *
 * @example
 * // Set 45 minutes to 1 September 2014 11:30:40:
 * const result = setMinutes(new Date(2014, 8, 1, 11, 30, 40), 45)
 * //=> Mon Sep 01 2014 11:45:40
 *
 * @fresh
 * @ensures invalid: implies(date instanceof Date && Number.isNaN(+date), Number.isNaN(+result))
 * @ensures from: implies(date instanceof Date && Math.abs(+date) <= 8.6e15 && minutes >= 0 && minutes <= 59, +result >= +date - 53 * 3600000)
 * @ensures to: implies(date instanceof Date && Math.abs(+date) <= 8.6e15 && minutes >= 0 && minutes <= 59, +result <= +date + 53 * 3600000)
 */
export function setMinutes<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  minutes: int,
  options?: SetMinutesOptions<ResultDate> | undefined,
): ResultDate {
  const date_ = toDate(date, options?.in);
  date_.setMinutes(minutes);
  return date_;
}
