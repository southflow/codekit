export interface ObfuscateOptions {
  keepFirst?: number;
  keepLast?: number;
  keepSpaces?: boolean;
  maskChar?: string;
}

export function obfuscateString(input: string, options: ObfuscateOptions = {}): string {
  const keepFirst = Math.max(0, Math.floor(options.keepFirst ?? 4));
  const keepLast = Math.max(0, Math.floor(options.keepLast ?? 4));
  const keepSpaces = options.keepSpaces ?? true;
  const maskChar = options.maskChar ?? '*';

  const chars = Array.from(input);
  // Nothing left to hide when the kept ends cover the whole string.
  if (keepFirst + keepLast >= chars.length) return input;

  const middleEnd = chars.length - keepLast;
  return chars
    .map((char, index) => {
      if (index < keepFirst || index >= middleEnd) return char;
      if (keepSpaces && /\s/.test(char)) return char;
      return maskChar;
    })
    .join('');
}
