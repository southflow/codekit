export interface PasswordOptions {
  length: number;
  upper: boolean;
  lower: boolean;
  digits: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
  guaranteeEach: boolean;
}

const SETS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?/~',
};

const AMBIGUOUS = /[0O1lI|`'"]/g;

function secureRandomInt(max: number): number {
  // Uniform random integer in [0, max) using rejection sampling.
  if (max <= 0) throw new Error('max must be positive');
  const maxUint32 = 0xffffffff;
  const limit = maxUint32 - (maxUint32 % max);
  const arr = new Uint32Array(1);
  let x: number;
  do {
    crypto.getRandomValues(arr);
    x = arr[0];
  } while (x >= limit);
  return x % max;
}

function pickRandom(chars: string): string {
  return chars[secureRandomInt(chars.length)];
}

/** Generate a cryptographically random password. */
export function generatePassword(opts: PasswordOptions): string {
  const length = Math.min(256, Math.max(1, Math.floor(opts.length)));
  let pool = '';
  const activeSets: string[] = [];

  const add = (key: keyof typeof SETS) => {
    let chars = SETS[key];
    if (opts.excludeAmbiguous) chars = chars.replace(AMBIGUOUS, '');
    if (chars.length) {
      pool += chars;
      activeSets.push(chars);
    }
  };

  if (opts.upper) add('upper');
  if (opts.lower) add('lower');
  if (opts.digits) add('digits');
  if (opts.symbols) add('symbols');

  if (!pool) return '';

  // Guarantee at least one character from each selected set.
  const result: string[] = [];
  if (opts.guaranteeEach && activeSets.length > 0 && length >= activeSets.length) {
    for (const set of activeSets) result.push(pickRandom(set));
  }

  while (result.length < length) {
    result.push(pickRandom(pool));
  }

  // Fisher–Yates shuffle with secure randomness.
  for (let i = result.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result.slice(0, length).join('');
}

export interface Strength {
  score: number; // 0–4
  label: string;
  color: string;
}

/** Rough strength estimate for display purposes. */
export function passwordStrength(pwd: string): Strength {
  if (!pwd) return { score: 0, label: 'None', color: 'bg-slate-200' };

  let poolSize = 0;
  if (/[a-z]/.test(pwd)) poolSize += 26;
  if (/[A-Z]/.test(pwd)) poolSize += 26;
  if (/[0-9]/.test(pwd)) poolSize += 10;
  if (/[^a-zA-Z0-9]/.test(pwd)) poolSize += 28;

  const entropy = pwd.length * Math.log2(poolSize || 1);

  let score = 0;
  if (entropy >= 28) score = 1;
  if (entropy >= 50) score = 2;
  if (entropy >= 72) score = 3;
  if (entropy >= 100) score = 4;

  const labels = ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'];
  const colors = [
    'bg-red-500',
    'bg-orange-500',
    'bg-yellow-500',
    'bg-lime-500',
    'bg-green-600',
  ];
  return { score, label: labels[score], color: colors[score] };
}
