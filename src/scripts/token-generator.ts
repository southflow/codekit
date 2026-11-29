export const TOKEN_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?',
} as const;

export interface TokenOptions {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export function generateToken(length: number, options: TokenOptions): string {
  const charset = (Object.keys(TOKEN_SETS) as (keyof TokenOptions)[])
    .filter((key) => options[key])
    .map((key) => TOKEN_SETS[key])
    .join('');

  const size = Math.floor(length);
  if (!charset || size < 1) return '';

  // Rejection sampling avoids modulo bias so every character is equally likely.
  const limit = Math.floor(0x100000000 / charset.length) * charset.length;
  let token = '';
  while (token.length < size) {
    const values = new Uint32Array(size - token.length);
    crypto.getRandomValues(values);
    for (const value of values) {
      if (value < limit) token += charset[value % charset.length];
    }
  }
  return token;
}
