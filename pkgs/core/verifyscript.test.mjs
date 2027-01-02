// Run with node verifyscript.test.mjs from this directory on Node 26.
import { findCounterexample } from '@verifyscript/core';
import { deepStrictEqual } from 'node:assert/strict';

const test = process.env.VITEST ? (await import('vitest')).test : (_, run) => run();

function check(name, generate, property) {
  test(name, () => {
    const failure = findCounterexample(generate, property, { numRuns: 5000 });
    deepStrictEqual(failure, undefined);
  });
}

import { tpIsSaturday } from './src/tp/isSaturday/index.ts';
import { tpIsSunday } from './src/tp/isSunday/index.ts';
import { tpIsWeekend } from './src/tp/isWeekend/index.ts';
import { startOfQuarter } from './src/startOfQuarter/index.ts';
import { endOfQuarter } from './src/endOfQuarter/index.ts';
import { lastDayOfQuarter } from './src/lastDayOfQuarter/index.ts';

check('ISO days in the weekend', i => Temporal.ZonedDateTime.from({ year: i(1900, 2100), month: i(1, 12), day: i(1, 28), timeZone: 'UTC' }),
  date => tpIsSaturday(date) === (date.dayOfWeek === 6) && tpIsSunday(date) === (date.dayOfWeek === 7) &&
    tpIsWeekend(date) === (date.dayOfWeek >= 6 && date.dayOfWeek <= 7));

check('finite quarter boundaries', i => new Date(i(-86000000, 86000000) * 86400000), date =>
  [startOfQuarter, endOfQuarter, lastDayOfQuarter].every(fn => Number.isFinite(+fn(date))));
