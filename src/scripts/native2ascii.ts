// Native2Ascii-style conversion: native text <-> pure-ASCII \uXXXX escapes.

function isAlnum(codePoint: number): boolean {
  return (
    (codePoint >= 0x30 && codePoint <= 0x39) || // 0-9
    (codePoint >= 0x41 && codePoint <= 0x5a) || // A-Z
    (codePoint >= 0x61 && codePoint <= 0x7a) // a-z
  );
}

function escapeUnit(codeUnit: number): string {
  return '\\u' + codeUnit.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Convert native text to ASCII `\uXXXX` escapes.
 * When `keepAlnum` is true, letters and digits are left untouched; every other
 * character (including punctuation and spaces) is escaped. Newlines are always
 * preserved so multi-line input keeps its structure.
 */
export function nativeToAscii(text: string, keepAlnum = true): string {
  let out = '';
  for (const ch of text) {
    const codePoint = ch.codePointAt(0) ?? 0;

    if (ch === '\n' || ch === '\r') {
      out += ch;
      continue;
    }
    if (keepAlnum && isAlnum(codePoint)) {
      out += ch;
      continue;
    }

    if (codePoint <= 0xffff) {
      out += escapeUnit(codePoint);
    } else {
      // Astral code points become a UTF-16 surrogate pair of escapes.
      for (let i = 0; i < ch.length; i++) out += escapeUnit(ch.charCodeAt(i));
    }
  }
  return out;
}

/** Convert ASCII `\uXXXX` (or `\u{...}`) escapes back to native text. */
export function asciiToNative(text: string): string {
  return text
    .replace(/\\u\{([0-9a-fA-F]{1,6})\}/g, (_, h: string) => {
      const codePoint = parseInt(h, 16);
      return codePoint >= 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : '\uFFFD';
    })
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h: string) => String.fromCharCode(parseInt(h, 16)));
}
