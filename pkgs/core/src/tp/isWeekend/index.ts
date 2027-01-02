import { tpIsSaturday } from "../isSaturday/index.ts";
import { tpIsSunday } from "../isSunday/index.ts";

/**
 * @ensures result === (date.dayOfWeek >= 6 && date.dayOfWeek <= 7)
 */
export function tpIsWeekend(date: Temporal.ZonedDateTime): boolean {
  return tpIsSaturday(date) || tpIsSunday(date);
}
