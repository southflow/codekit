import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { evaluate } from '../src/scripts/calculator';
import { convertTemperature } from '../src/scripts/temperature';
import { getCategory, convert } from '../src/scripts/units';
import { toRoman, fromRoman } from '../src/scripts/roman-numeral';
import { computeDiff } from '../src/scripts/text-diff';
import { countCharacters, countWords, byteSize } from '../src/scripts/text-stats';
import { decodeUnicode, encodeUnicode } from '../src/scripts/unicode';

test('calculator evaluates functions and precedence', () => {
  assert.equal(evaluate('2 + 3 * 4'), 14);
  assert.equal(evaluate('sqrt(9) + sin(0)'), 3);
});

test('temperature conversions round trip', () => {
  assert.equal(convertTemperature(0, 'celsius', 'fahrenheit'), 32);
  assert.ok(Math.abs(convertTemperature(32, 'fahrenheit', 'celsius')) < 1e-12);
});

test('unit converter uses the declared factors', () => {
  const length = getCategory('length');
  assert.ok(length);
  assert.equal(convert(length, 'km', 'm', 1), 1000);
});

test('Roman numeral conversion validates canonical values', () => {
  assert.equal(toRoman(1999), 'MCMXCIX');
  assert.equal(fromRoman('MCMXCIX'), 1999);
  assert.equal(fromRoman('IC'), null);
});

test('text diff reports changed lines', () => {
  const result = computeDiff('one\ntwo', 'one\nthree');
  assert.equal(result.stats.additions, 1);
  assert.equal(result.stats.deletions, 1);
});

test('text statistics handle Unicode code points and UTF-8 bytes', () => {
  assert.equal(countCharacters('😀a'), 2);
  assert.equal(countWords('hello  world'), 2);
  assert.equal(byteSize('你好'), 6);
});

test('Unicode encoder and decoder round trip', () => {
  const encoded = encodeUnicode('Hi 😀', 'es6');
  assert.equal(encoded, '\\u0048\\u0069\\u0020\\u{1F600}');
  assert.equal(decodeUnicode(encoded), 'Hi 😀');
});
