export type BitwiseOp = 'and' | 'or' | 'xor' | 'not' | 'shl' | 'shr';

/** Parse a non-negative integer written as decimal, 0x hex, 0b binary or 0o octal. */
export function parseInteger(input: string): bigint | null {
  const text = input.trim().replace(/_/g, '');
  if (!/^(0x[0-9a-f]+|0b[01]+|0o[0-7]+|[0-9]+)$/i.test(text)) return null;
  try {
    const value = BigInt(text);
    return value >= 0n ? value : null;
  } catch {
    return null;
  }
}

export function bitLength(value: bigint): number {
  if (value <= 0n) return 0;
  return value.toString(2).length;
}

/** Round a required number of bits up to 8, 16, 32, 64, 128 … */
export function roundWidth(bits: number): number {
  let width = 8;
  while (width < bits) width *= 2;
  return width;
}

export function maskFor(width: number): bigint {
  return (1n << BigInt(width)) - 1n;
}

export function applyBitwise(
  op: BitwiseOp,
  a: bigint,
  b: bigint,
  width: number,
): bigint | null {
  if (width < 1) return null;
  const mask = maskFor(width);

  switch (op) {
    case 'and':
      return (a & b) & mask;
    case 'or':
      return (a | b) & mask;
    case 'xor':
      return (a ^ b) & mask;
    case 'not':
      return (~a) & mask;
    case 'shl':
      if (b > 1024n) return null;
      return (a << b) & mask;
    case 'shr':
      if (b > 1024n) return null;
      return (a & mask) >> b;
    default:
      return null;
  }
}

/** Interpret an unsigned value as signed two's complement within `width` bits. */
export function signedValue(value: bigint, width: number): bigint {
  const sign = 1n << BigInt(width - 1);
  return value >= sign ? value - (1n << BigInt(width)) : value;
}
