const ROMAN_VALUES: [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

const ROMAN_PATTERN = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;
const ROMAN_DIGITS: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

export function toRoman(value: number): string | null {
  if (!Number.isInteger(value) || value < 1 || value > 3999) return null;

  let remaining = value;
  let result = '';
  for (const [amount, numeral] of ROMAN_VALUES) {
    while (remaining >= amount) {
      result += numeral;
      remaining -= amount;
    }
  }
  return result;
}

export function fromRoman(value: string): number | null {
  const roman = value.trim().toUpperCase();
  if (!roman || !ROMAN_PATTERN.test(roman)) return null;

  let total = 0;
  for (let index = 0; index < roman.length; index += 1) {
    const current = ROMAN_DIGITS[roman[index]];
    const next = ROMAN_DIGITS[roman[index + 1]] ?? 0;
    total += current < next ? -current : current;
  }

  return toRoman(total) === roman ? total : null;
}
