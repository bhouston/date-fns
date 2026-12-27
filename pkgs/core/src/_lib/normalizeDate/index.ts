import { constructFrom } from "../../constructFrom/index.ts";
import type { ContextFn, DateArg } from "../../types.ts";

/**
 * Gives `date` as `normalizeDates(context, first, second)` does: without
 * a context, the first object of the two decides which constructor makes it.
 *
 * @fresh
 * @ensures date: implies(date instanceof Date, Object.is(+result, +date))
 * @ensures number: implies(typeof date === 'number', Object.is(+result, +new Date(date)))
 */
export function normalizeDate(
  context: ContextFn<Date> | DateArg<Date> | undefined,
  first: DateArg<Date> & {},
  second: DateArg<Date> & {},
  date: DateArg<Date> & {},
): Date {
  return typeof first === "object"
    ? constructFrom(context || first, date)
    : constructFrom(context || second, date);
}
