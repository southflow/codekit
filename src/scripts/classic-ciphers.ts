const MORSE: Record<string, string> = {
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
  '0': '-----',
  '1': '.----',
  '2': '..---',
  '3': '...--',
  '4': '....-',
  '5': '.....',
  '6': '-....',
  '7': '--...',
  '8': '---..',
  '9': '----.',
  '.': '.-.-.-',
  ',': '--..--',
  '?': '..--..',
  "'": '.----.',
  '!': '-.-.--',
  '/': '-..-.',
  '(': '-.--.',
  ')': '-.--.-',
  '&': '.-...',
  ':': '---...',
  ';': '-.-.-.',
  '=': '-...-',
  '+': '.-.-.',
  '-': '-....-',
  _: '..--.-',
  '"': '.-..-.',
  $: '...-..-',
  '@': '.--.-.',
};

const MORSE_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE).map(([character, code]) => [code, character]),
);

export function morseEncode(text: string) {
  return text
    .trim()
    .toUpperCase()
    .split(/\s+/)
    .map((word) =>
      Array.from(word)
        .map((character) => MORSE[character])
        .filter(Boolean)
        .join(' '),
    )
    .filter(Boolean)
    .join(' / ');
}

export function morseDecode(code: string) {
  return code
    .trim()
    .split(/\s*\/\s*/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .map((symbol) => MORSE_REVERSE[symbol] ?? '')
        .join(''),
    )
    .filter(Boolean)
    .join(' ');
}

export interface HillKey {
  a: number;
  b: number;
  c: number;
  d: number;
}

const mod = (value: number, base: number) => ((value % base) + base) % base;

const gcd = (left: number, right: number): number => (right === 0 ? left : gcd(right, left % right));

const modInverse = (value: number, base: number) => {
  for (let candidate = 1; candidate < base; candidate++) {
    if (mod(value * candidate, base) === 1) return candidate;
  }
  return 0;
};

export function isHillKeyValid(key: HillKey) {
  const determinant = mod(key.a * key.d - key.b * key.c, 26);
  return gcd(determinant, 26) === 1;
}

const hillLetters = (text: string) => {
  const letters = text.toUpperCase().replace(/[^A-Z]/g, '');
  return letters.length % 2 === 0 ? letters : `${letters}X`;
};

const applyMatrix = (letters: string, a: number, b: number, c: number, d: number) => {
  let result = '';
  for (let index = 0; index < letters.length; index += 2) {
    const x = letters.charCodeAt(index) - 65;
    const y = letters.charCodeAt(index + 1) - 65;
    result += String.fromCharCode(65 + mod(a * x + b * y, 26));
    result += String.fromCharCode(65 + mod(c * x + d * y, 26));
  }
  return result;
};

export function hillEncrypt(text: string, key: HillKey) {
  return applyMatrix(hillLetters(text), key.a, key.b, key.c, key.d);
}

export function hillDecrypt(text: string, key: HillKey) {
  const determinant = mod(key.a * key.d - key.b * key.c, 26);
  const inverse = modInverse(determinant, 26);

  if (inverse === 0) throw new Error('The key matrix is not invertible modulo 26.');

  return applyMatrix(
    hillLetters(text),
    mod(inverse * key.d, 26),
    mod(-inverse * key.b, 26),
    mod(-inverse * key.c, 26),
    mod(inverse * key.a, 26),
  );
}
