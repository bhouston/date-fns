/**
 * @ensures result === (date.dayOfWeek === 7)
 */
export function tpIsSunday(date: Temporal.ZonedDateTime): boolean {
  return date.dayOfWeek === 7;
}
