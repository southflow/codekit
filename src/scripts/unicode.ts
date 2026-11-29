export type EscapeFormat = 'js' | 'es6' | 'uplus' | 'html-dec' | 'html-hex' | 'css';

export interface EscapeFormatOption {
  id: EscapeFormat;
  name: string;
}

export const ESCAPE_FORMATS: EscapeFormatOption[] = [
  { id: 'js', name: 'JavaScript \\uXXXX' },
  { id: 'es6', name: 'ES6 \\u{XXXXX}' },
  { id: 'uplus', name: 'Code point U+XXXX' },
  { id: 'html-dec', name: 'HTML decimal &#20320;' },
  { id: 'html-hex', name: 'HTML hex &#x4F60;' },
  { id: 'css', name: 'CSS \\XXXX' },
];

export interface LanguageSample {
  id: string;
  name: string;
  sample: string;
}

// A language is included mainly to demonstrate that non-ASCII scripts round-trip
// correctly. Any of these samples can be encoded to Unicode and back.
export const LANGUAGES: LanguageSample[] = [
  { id: 'english', name: 'English', sample: 'Hello, world!' },
  { id: 'french', name: 'Français (French)', sample: 'Bonjour, comment ça va ?' },
  { id: 'german', name: 'Deutsch (German)', sample: 'Grüße aus München!' },
  { id: 'spanish', name: 'Español (Spanish)', sample: '¡Hola! ¿Cómo estás?' },
  { id: 'portuguese', name: 'Português (Portuguese)', sample: 'Olá, como você está?' },
  { id: 'italian', name: 'Italiano (Italian)', sample: 'Ciao, come stai?' },
  { id: 'russian', name: 'Русский (Russian)', sample: 'Привет, мир!' },
  { id: 'greek', name: 'Ελληνικά (Greek)', sample: 'Γειά σου Κόσμε!' },
  { id: 'japanese', name: '日本語 (Japanese)', sample: 'こんにちは、世界！' },
  { id: 'korean', name: '한국어 (Korean)', sample: '안녕하세요!' },
  { id: 'chinese', name: '中文 (Chinese)', sample: '你好，世界！' },
  { id: 'arabic', name: 'العربية (Arabic)', sample: 'مرحبا بالعالم!' },
  { id: 'hebrew', name: 'עברית (Hebrew)', sample: 'שלום עולם!' },
  { id: 'hindi', name: 'हिन्दी (Hindi)', sample: 'नमस्ते दुनिया!' },
  { id: 'thai', name: 'ไทย (Thai)', sample: 'สวัสดีชาวโลก!' },
  { id: 'emoji', name: 'Emoji', sample: '😀 🎉 🚀 🌍' },
];

function hex(value: number, pad = 4): string {
  return value.toString(16).toUpperCase().padStart(pad, '0');
}

function escapeChar(ch: string, codePoint: number, format: EscapeFormat): string {
  switch (format) {
    case 'js': {
      // JavaScript's \uXXXX form uses UTF-16 code units, so astral characters
      // become a surrogate pair (e.g. 😀 -> \uD83D\uDE00).
      let out = '';
      for (let i = 0; i < ch.length; i++) {
        out += `\\u${hex(ch.charCodeAt(i))}`;
      }
      return out;
    }
    case 'es6':
      return codePoint <= 0xffff ? `\\u${hex(codePoint)}` : `\\u{${codePoint.toString(16).toUpperCase()}}`;
    case 'uplus':
      return `U+${codePoint.toString(16).toUpperCase().padStart(4, '0')}`;
    case 'html-dec':
      return `&#${codePoint};`;
    case 'html-hex':
      return `&#x${codePoint.toString(16).toUpperCase()};`;
    case 'css':
      return `\\${codePoint.toString(16).toUpperCase()}`;
  }
}

/** Encode text into Unicode escapes. Iterates by code point so emoji stay intact. */
export function encodeUnicode(input: string, format: EscapeFormat, nonAsciiOnly = false): string {
  let out = '';
  for (const ch of input) {
    const codePoint = ch.codePointAt(0) ?? 0;
    if (nonAsciiOnly && codePoint <= 0x7f) {
      out += ch;
      continue;
    }
    out += escapeChar(ch, codePoint, format);
  }
  return out;
}

function safeChar(codePoint: number): string {
  if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 0x10ffff) {
    return '\uFFFD';
  }
  return String.fromCodePoint(codePoint);
}

/**
 * Decode Unicode escapes back to text. Auto-detects \u{...}, \uXXXX, \xXX,
 * U+XXXX and HTML entities (decimal and hex). CSS escapes are intentionally
 * not auto-detected because a bare backslash is too ambiguous.
 */
export function decodeUnicode(input: string): string {
  return input
    .replace(/\\u\{([0-9a-fA-F]{1,6})\}/g, (_, h: string) => safeChar(parseInt(h, 16)))
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h: string) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, h: string) => String.fromCharCode(parseInt(h, 16)))
    .replace(/U\+([0-9a-fA-F]{4,6})/g, (_, h: string) => safeChar(parseInt(h, 16)))
    .replace(/&#x([0-9a-fA-F]{1,6});/g, (_, h: string) => safeChar(parseInt(h, 16)))
    .replace(/&#([0-9]{1,7});/g, (_, d: string) => safeChar(parseInt(d, 10)));
}
