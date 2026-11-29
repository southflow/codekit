export type BaseName = 'base58' | 'base62' | 'base85' | 'base91' | 'base100';

const base58Alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const base62Alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const base85Alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_`{|}~';
const base91Alphabet =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;<=>?@[]^_`{|}~"';

const EMOJI_BASE = 0x1f3f7;

function encodeBaseN(bytes: Uint8Array, alphabet: string) {
  const base = alphabet.length;
  let zeros = 0;
  while (zeros < bytes.length && bytes[zeros] === 0) zeros++;

  const digits: number[] = [];
  for (let index = zeros; index < bytes.length; index++) {
    let carry = bytes[index];
    for (let digit = 0; digit < digits.length; digit++) {
      carry += digits[digit] * 256;
      digits[digit] = carry % base;
      carry = Math.floor(carry / base);
    }
    while (carry > 0) {
      digits.push(carry % base);
      carry = Math.floor(carry / base);
    }
  }

  let result = alphabet[0].repeat(zeros);
  for (let index = digits.length - 1; index >= 0; index--) {
    result += alphabet[digits[index]];
  }
  return result;
}

function decodeBaseN(text: string, alphabet: string) {
  const base = alphabet.length;
  let zeros = 0;
  while (zeros < text.length && text[zeros] === alphabet[0]) zeros++;

  const bytes: number[] = [];
  for (let index = zeros; index < text.length; index++) {
    const value = alphabet.indexOf(text[index]);
    if (value < 0) throw new Error(`Invalid character "${text[index]}"`);

    let carry = value;
    for (let byte = 0; byte < bytes.length; byte++) {
      carry += bytes[byte] * base;
      bytes[byte] = carry & 0xff;
      carry >>= 8;
    }
    while (carry > 0) {
      bytes.push(carry & 0xff);
      carry >>= 8;
    }
  }

  const output = new Uint8Array(zeros + bytes.length);
  for (let index = 0; index < bytes.length; index++) {
    output[output.length - 1 - index] = bytes[index];
  }
  return output;
}

function encodeBase85(bytes: Uint8Array) {
  const base = 85;
  let result = '';

  for (let index = 0; index < bytes.length; index += 4) {
    const chunk = [0, 0, 0, 0];
    const length = Math.min(4, bytes.length - index);
    for (let offset = 0; offset < length; offset++) chunk[offset] = bytes[index + offset];

    let value = ((chunk[0] << 24) | (chunk[1] << 16) | (chunk[2] << 8) | chunk[3]) >>> 0;
    const chars: string[] = [];
    for (let digit = 0; digit < 5; digit++) {
      chars.push(base85Alphabet[value % base]);
      value = Math.floor(value / base);
    }
    result += chars.reverse().slice(0, length + 1).join('');
  }

  return result;
}

function decodeBase85(text: string) {
  const values: number[] = [];
  for (const char of text) {
    const value = base85Alphabet.indexOf(char);
    if (value < 0) throw new Error(`Invalid character "${char}"`);
    values.push(value);
  }

  const bytes: number[] = [];
  for (let index = 0; index < values.length; index += 5) {
    const length = Math.min(5, values.length - index);
    let value = 0;
    for (let digit = 0; digit < 5; digit++) {
      value = value * 85 + (digit < length ? values[index + digit] : 84);
    }

    const chunk = [
      Math.floor(value / 16777216) & 0xff,
      Math.floor(value / 65536) & 0xff,
      Math.floor(value / 256) & 0xff,
      value & 0xff,
    ];
    for (let offset = 0; offset < length - 1; offset++) bytes.push(chunk[offset]);
  }

  return new Uint8Array(bytes);
}

function encodeBase91(bytes: Uint8Array) {
  let result = '';
  let queue = 0;
  let bits = 0;

  for (const byte of bytes) {
    queue |= byte << bits;
    bits += 8;

    if (bits > 13) {
      let value = queue & 8191;
      if (value > 88) {
        queue >>= 13;
        bits -= 13;
      } else {
        value = queue & 16383;
        queue >>= 14;
        bits -= 14;
      }
      result += base91Alphabet[value % 91] + base91Alphabet[Math.floor(value / 91)];
    }
  }

  if (bits > 0) {
    result += base91Alphabet[queue % 91];
    if (bits > 7 || queue > 90) result += base91Alphabet[Math.floor(queue / 91)];
  }

  return result;
}

function decodeBase91(text: string) {
  const bytes: number[] = [];
  let queue = 0;
  let bits = 0;
  let value = -1;

  for (const char of text) {
    const digit = base91Alphabet.indexOf(char);
    if (digit < 0) throw new Error(`Invalid character "${char}"`);

    if (value < 0) {
      value = digit;
    } else {
      value += digit * 91;
      queue |= value << bits;
      bits += (value & 8191) > 88 ? 13 : 14;
      while (bits > 7) {
        bytes.push(queue & 0xff);
        queue >>= 8;
        bits -= 8;
      }
      value = -1;
    }
  }

  if (value >= 0) bytes.push((queue | (value << bits)) & 0xff);
  return new Uint8Array(bytes);
}

function encodeBase100(bytes: Uint8Array) {
  let result = '';
  for (const byte of bytes) result += String.fromCodePoint(EMOJI_BASE + byte);
  return result;
}

function decodeBase100(text: string) {
  const bytes: number[] = [];
  for (const char of text) {
    if (/\s/.test(char)) continue;
    const code = char.codePointAt(0) ?? 0;
    if (code < EMOJI_BASE || code > EMOJI_BASE + 0xff) {
      throw new Error(`Invalid Base100 character "${char}"`);
    }
    bytes.push(code - EMOJI_BASE);
  }
  return new Uint8Array(bytes);
}

export function encodeBase(name: BaseName, bytes: Uint8Array) {
  switch (name) {
    case 'base58':
      return encodeBaseN(bytes, base58Alphabet);
    case 'base62':
      return encodeBaseN(bytes, base62Alphabet);
    case 'base85':
      return encodeBase85(bytes);
    case 'base91':
      return encodeBase91(bytes);
    case 'base100':
      return encodeBase100(bytes);
  }
}

export function decodeBase(name: BaseName, text: string) {
  switch (name) {
    case 'base58':
      return decodeBaseN(text.trim(), base58Alphabet);
    case 'base62':
      return decodeBaseN(text.trim(), base62Alphabet);
    case 'base85':
      return decodeBase85(text.trim());
    case 'base91':
      return decodeBase91(text.trim());
    case 'base100':
      return decodeBase100(text.trim());
  }
}
