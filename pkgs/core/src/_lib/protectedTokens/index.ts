const dayOfYearTokenRE = /^D+$/;
const weekYearTokenRE = /^Y+$/;

const throwTokens = ["D", "DD", "YY", "YYYY"];

/**
 * @ensures some: implies(token === 'D' || token === 'DD' || token === 'DDD' || token === 'DDDD', result)
 * @ensures none: implies(token === '' || token === 'd' || token === 'dd' || token === 'ddd' || token === 'dddd', !result)
 * @ensures first: implies(result, token.startsWith('D'))
 * @ensures last: implies(result, token.endsWith('D'))
 * @ensures other: implies(result, !token.includes('Y'))
 */
export function isProtectedDayOfYearToken(token: string) {
  return dayOfYearTokenRE.test(token);
}

/**
 * @ensures some: implies(token === 'Y' || token === 'YY' || token === 'YYY' || token === 'YYYY', result)
 * @ensures none: implies(token === '' || token === 'y' || token === 'yy' || token === 'yyy' || token === 'yyyy', !result)
 * @ensures first: implies(result, token.startsWith('Y'))
 * @ensures last: implies(result, token.endsWith('Y'))
 * @ensures other: implies(result, !token.includes('D'))
 */
export function isProtectedWeekYearToken(token: string) {
  return weekYearTokenRE.test(token);
}

/**
 * @requires token.length > 0
 * @ensures token !== "D" && token !== "DD" && token !== "YY" && token !== "YYYY"
 */
export function warnOrThrowProtectedError(
  token: string,
  format: string,
  input: string,
): void {
  const _message = message(token, format, input);
  console.warn(_message);
  if (throwTokens.includes(token)) throw new RangeError(_message);
}

/**
 * @requires token.length > 0
 * @ensures result.startsWith("Use ") && result.includes(format) && result.includes(input)
 */
function message(token: string, format: string, input: string) {
  const subject = token[0] === "Y" ? "years" : "days of the month";
  return `Use \`${token.toLowerCase()}\` instead of \`${token}\` (in \`${format}\`) for formatting ${subject} to the input \`${input}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
