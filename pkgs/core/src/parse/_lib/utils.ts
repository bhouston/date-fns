import type { int, uint8 } from "@verifyscript/core";
import type { LocaleDayPeriod } from "../../locale/types.ts";
import {
  millisecondsInHour,
  millisecondsInMinute,
  millisecondsInSecond,
} from "../../constants/index.ts";
import type { ParseResult } from "./types.ts";
import { numericPatterns } from "./constants.ts";

export function mapValue<TInput, TResult>(
  parseFnResult: ParseResult<TInput>,
  mapFn: (value: TInput) => TResult,
): ParseResult<TResult> {
  if (!parseFnResult) {
    return parseFnResult;
  }

  return {
    value: mapFn(parseFnResult.value),
    rest: parseFnResult.rest,
  };
}

export function parseNumericPattern(
  pattern: RegExp,
  dateString: string,
): ParseResult<number> {
  const matchResult = dateString.match(pattern);

  if (!matchResult) {
    return null;
  }

  return {
    value: parseInt(matchResult[0], 10),
    rest: dateString.slice(matchResult[0].length),
  };
}

export function parseTimezonePattern(
  pattern: RegExp,
  dateString: string,
): ParseResult<number> {
  const matchResult = dateString.match(pattern);

  if (!matchResult) {
    return null;
  }

  // Input is 'Z'
  if (matchResult[0] === "Z") {
    return {
      value: 0,
      rest: dateString.slice(1),
    };
  }

  const sign = matchResult[1] === "+" ? 1 : -1;
  const hours = matchResult[2] ? parseInt(matchResult[2], 10) : 0;
  const minutes = matchResult[3] ? parseInt(matchResult[3], 10) : 0;
  const seconds = matchResult[5] ? parseInt(matchResult[5], 10) : 0;

  return {
    value:
      sign *
      (hours * millisecondsInHour +
        minutes * millisecondsInMinute +
        seconds * millisecondsInSecond),
    rest: dateString.slice(matchResult[0].length),
  };
}

export function parseAnyDigitsSigned(dateString: string): ParseResult<number> {
  return parseNumericPattern(numericPatterns.anyDigitsSigned, dateString);
}

export function parseNDigits(
  n: number,
  dateString: string,
): ParseResult<number> {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigit, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigits, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigits, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigits, dateString);
    default:
      return parseNumericPattern(new RegExp("^\\d{1," + n + "}"), dateString);
  }
}

export function parseNDigitsSigned(
  n: number,
  dateString: string,
): ParseResult<number> {
  switch (n) {
    case 1:
      return parseNumericPattern(numericPatterns.singleDigitSigned, dateString);
    case 2:
      return parseNumericPattern(numericPatterns.twoDigitsSigned, dateString);
    case 3:
      return parseNumericPattern(numericPatterns.threeDigitsSigned, dateString);
    case 4:
      return parseNumericPattern(numericPatterns.fourDigitsSigned, dateString);
    default:
      return parseNumericPattern(new RegExp("^-?\\d{1," + n + "}"), dateString);
  }
}

/**
 * @ensures inDay: Number.isInteger(result) && 0 <= result && result < 24
 * @ensures half: implies(dayPeriod === 'am', result === 0) && implies(dayPeriod === 'pm' || dayPeriod === 'noon', result === 12)
 * @ensures order: implies(dayPeriod === 'morning', 0 < result && result < 12) && implies(dayPeriod === 'evening', result > 12)
 */
export function dayPeriodEnumToHours(dayPeriod: LocaleDayPeriod): uint8 {
  switch (dayPeriod) {
    case "morning":
      return 4;
    case "evening":
      return 17;
    case "pm":
    case "noon":
    case "afternoon":
      return 12;
    case "am":
    case "midnight":
    case "night":
    default:
      return 0;
  }
}

/**
 * @requires twoDigitYear >= 0 && twoDigitYear <= 99
 * @requires currentYear >= -271822 && currentYear <= 275760
 * @ensures implies(currentYear > 0, result > 0)
 * @ensures implies(currentYear > 50, result >= currentYear - 50 && result < currentYear + 50)
 * @ensures implies(currentYear <= -50, result > currentYear - 50 && result <= currentYear + 50)
 * @ensures implies(currentYear <= 0, result <= 0)
 */
export function normalizeTwoDigitYear(
  twoDigitYear: int,
  currentYear: int,
): number {
  const isCommonEra = currentYear > 0;
  // Absolute number of the current year:
  // 1 -> 1 AC
  // 0 -> 1 BC
  // -1 -> 2 BC
  const absCurrentYear = isCommonEra ? currentYear : 1 - currentYear;

  let result;
  if (absCurrentYear <= 50) {
    result = twoDigitYear || 100;
  } else {
    const rangeEnd = absCurrentYear + 50;
    const rangeEndCentury = Math.trunc(rangeEnd / 100) * 100;
    const isPreviousCentury = twoDigitYear >= rangeEnd % 100;
    result = twoDigitYear + rangeEndCentury - (isPreviousCentury ? 100 : 0);
  }

  return isCommonEra ? result : 1 - result;
}

/**
 * @ensures leap: result === (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0))
 */
export function isLeapYearIndex(year: int): boolean {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}
