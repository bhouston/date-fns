/**
 * @ensures result === (date.dayOfWeek === 6)
 */
export function tpIsSaturday(date: Temporal.ZonedDateTime): boolean {
  return date.dayOfWeek === 6;
}
