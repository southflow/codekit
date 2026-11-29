const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const BASES = [2, 4, 8, 10, 16, 32] as const;

/** Parse a string in the given base into a BigInt. Supports a leading sign. */
export function parseToBigInt(input: string, base: number): bigint {
  let s = input.trim().replace(/[\s_]/g, '');
  if (!s) throw new Error('Enter a value to convert.');
  if (s.includes('.')) throw new Error('Only whole integer values are supported.');

  let negative = false;
  if (s[0] === '-') {
    negative = true;
    s = s.slice(1);
  } else if (s[0] === '+') {
    s = s.slice(1);
  }
  if (!s) throw new Error('Enter a value to convert.');

  const bigBase = BigInt(base);
  let result = 0n;
  for (const raw of s) {
    const digit = DIGITS.indexOf(raw.toUpperCase());
    if (digit < 0 || digit >= base) {
      throw new Error(`"${raw}" is not a valid digit in base ${base}.`);
    }
    result = result * bigBase + BigInt(digit);
  }
  return negative ? -result : result;
}

/** Format a BigInt in the given base (2–36), using 0–9 and A–Z digits. */
export function toBase(value: bigint, base: number): string {
  if (base < 2 || base > 36) throw new Error('Unsupported base.');
  if (value === 0n) return '0';

  const negative = value < 0n;
  let v = negative ? -value : value;
  const bigBase = BigInt(base);
  let out = '';
  while (v > 0n) {
    out = DIGITS[Number(v % bigBase)] + out;
    v /= bigBase;
  }
  return negative ? `-${out}` : out;
}
