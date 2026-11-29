// HTML escaping plus URL percent-encoding, designed for pasting URL addresses.
// Encode: (optional percent-encode) then HTML-escape, so a URL with non-ASCII
// characters and ampersands can be embedded safely in HTML.
// Decode: HTML-unescape then percent-decode.

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00A0',
  copy: '\u00A9',
  reg: '\u00AE',
  trade: '\u2122',
  euro: '\u20AC',
  pound: '\u00A3',
  yen: '\u00A5',
  cent: '\u00A2',
  deg: '\u00B0',
  plusmn: '\u00B1',
  times: '\u00D7',
  divide: '\u00F7',
  hellip: '\u2026',
  mdash: '\u2014',
  ndash: '\u2013',
  laquo: '\u00AB',
  raquo: '\u00BB',
};

function fromCodePoint(codePoint: number): string {
  if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 0x10ffff) {
    return '\uFFFD';
  }
  return String.fromCodePoint(codePoint);
}

/** Escape the five HTML-significant characters. */
export function htmlEncode(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Decode numeric entities and a set of common named entities. */
export function htmlDecode(input: string): string {
  return input
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h: string) => fromCodePoint(parseInt(h, 16)))
    .replace(/&#([0-9]+);/g, (_, d: string) => fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-zA-Z][a-zA-Z0-9]*);/g, (match: string, name: string) => NAMED_ENTITIES[name] ?? match);
}

/**
 * Percent-encode for URLs using encodeURI, which keeps reserved characters
 * (: / ? # & = + $ , ; @) intact while encoding spaces and non-ASCII text.
 */
export function percentEncode(input: string): string {
  try {
    return encodeURI(input);
  } catch {
    return input;
  }
}

/** Decode all %XX sequences, reassembling multi-byte UTF-8 correctly. */
export function percentDecode(input: string): string {
  const bytes: number[] = [];
  for (let i = 0; i < input.length; ) {
    if (input[i] === '%' && /^[0-9a-fA-F]{2}$/.test(input.slice(i + 1, i + 3))) {
      bytes.push(parseInt(input.slice(i + 1, i + 3), 16));
      i += 3;
    } else {
      const codePoint = input.codePointAt(i) ?? 0;
      const ch = String.fromCodePoint(codePoint);
      for (const b of new TextEncoder().encode(ch)) bytes.push(b);
      i += ch.length;
    }
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(Uint8Array.from(bytes));
}
