export interface Charset {
  id: string; // WHATWG TextDecoder label
  name: string;
  group: string;
  multibyte?: boolean;
}

// Common legacy character sets grouped by language. Any label supported by the
// browser's TextDecoder can be added here; the encoder is derived from it.
export const CHARSETS: Charset[] = [
  { id: 'shift_jis', name: 'Japanese — Shift_JIS', group: 'Japanese', multibyte: true },
  { id: 'euc-jp', name: 'Japanese — EUC-JP', group: 'Japanese', multibyte: true },

  { id: 'gbk', name: 'Chinese Simplified — GBK', group: 'Chinese', multibyte: true },
  { id: 'gb18030', name: 'Chinese Simplified — GB18030', group: 'Chinese', multibyte: true },
  { id: 'big5', name: 'Chinese Traditional — Big5', group: 'Chinese', multibyte: true },

  { id: 'euc-kr', name: 'Korean — EUC-KR', group: 'Korean', multibyte: true },

  { id: 'windows-1252', name: 'Western European (FR / DE / ES / IT / PT) — Windows-1252', group: 'Western European' },
  { id: 'iso-8859-15', name: 'Western European (Latin-9, with €) — ISO-8859-15', group: 'Western European' },

  { id: 'iso-8859-2', name: 'Central European (PL / CZ / HU) — ISO-8859-2', group: 'Central European' },

  { id: 'windows-1251', name: 'Cyrillic (RU / UK / BG) — Windows-1251', group: 'Cyrillic' },
  { id: 'koi8-r', name: 'Cyrillic (Russian) — KOI8-R', group: 'Cyrillic' },

  { id: 'iso-8859-7', name: 'Greek — ISO-8859-7', group: 'Greek' },
  { id: 'windows-1256', name: 'Arabic — Windows-1256', group: 'Arabic' },
  { id: 'iso-8859-8', name: 'Hebrew — ISO-8859-8', group: 'Hebrew' },
  { id: 'windows-874', name: 'Thai — Windows-874 (TIS-620)', group: 'Thai' },
  { id: 'windows-1258', name: 'Vietnamese — Windows-1258', group: 'Vietnamese' },
  { id: 'windows-1254', name: 'Turkish — Windows-1254', group: 'Turkish' },
  { id: 'windows-1257', name: 'Baltic — Windows-1257', group: 'Baltic' },
];

export const CHARSET_GROUPS: string[] = Array.from(new Set(CHARSETS.map((c) => c.group)));

function getCharset(id: string): Charset {
  const charset = CHARSETS.find((c) => c.id === id);
  if (!charset) throw new Error(`Unknown charset: ${id}`);
  return charset;
}

// char -> byte sequence, built once per charset by decoding candidate byte
// sequences and inverting the result. This lets us *encode* with legacy
// charsets even though the browser only ships TextDecoder (decode-only).
const encoderCache = new Map<string, Map<string, number[]>>();

function buildEncoder(charset: Charset): Map<string, number[]> {
  const cached = encoderCache.get(charset.id);
  if (cached) return cached;

  const map = new Map<string, number[]>();
  const decoder = new TextDecoder(charset.id, { fatal: false });
  const consider = (bytes: number[]) => {
    const ch = decoder.decode(Uint8Array.from(bytes));
    if (ch.length === 1 && ch !== '\uFFFD' && !map.has(ch)) {
      map.set(ch, bytes);
    }
  };

  // Single-byte mappings (ASCII plus any single-byte extensions).
  for (let b = 0; b < 256; b++) consider([b]);

  // Two-byte mappings for CJK charsets.
  if (charset.multibyte) {
    for (let lead = 0x81; lead <= 0xfe; lead++) {
      for (let trail = 0x40; trail <= 0xfe; trail++) {
        if (trail === 0x7f) continue;
        consider([lead, trail]);
      }
    }
  }

  encoderCache.set(charset.id, map);
  return map;
}

export interface EncodeResult {
  bytes: Uint8Array;
  /** Characters that cannot be represented in the target charset. */
  unmapped: string[];
}

/** Encode a UTF-8 (JS) string into the bytes of a legacy charset. */
export function encodeFromUtf8(text: string, charsetId: string): EncodeResult {
  const map = buildEncoder(getCharset(charsetId));
  const out: number[] = [];
  const unmapped: string[] = [];

  for (const ch of text) {
    const bytes = map.get(ch);
    if (bytes) {
      out.push(...bytes);
    } else {
      out.push(0x3f); // '?'
      unmapped.push(ch);
    }
  }

  return { bytes: Uint8Array.from(out), unmapped };
}

/** Decode legacy-charset bytes into a UTF-8 (JS) string. */
export function decodeToUtf8(bytes: Uint8Array, charsetId: string): string {
  return new TextDecoder(getCharset(charsetId).id, { fatal: false }).decode(bytes);
}

export function bytesToHex(bytes: Uint8Array, spaced = true): string {
  const parts = Array.from(bytes, (b) => b.toString(16).toUpperCase().padStart(2, '0'));
  return spaced ? parts.join(' ') : parts.join('');
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/0x/gi, '').replace(/[\s,;:]+/g, '');
  if (!clean) return new Uint8Array(0);
  if (!/^[0-9a-fA-F]+$/.test(clean)) {
    throw new Error('Hex input contains non-hex characters.');
  }
  if (clean.length % 2 !== 0) {
    throw new Error('Hex input must contain an even number of digits.');
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64.trim());
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}
