export type CategoryId =
  | 'encoding'
  | 'encryption'
  | 'utilities'
  | 'color'
  | 'calendar'
  | 'exchange'
  | 'text'
  | 'database'
  | 'languages'
  | 'geo';

export interface ToolMeta {
  slug: string;
  name: string;
  description: string;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  tagline: string;
  /** When set, navigation links straight to this tool instead of a category page. */
  href?: string;
  tools: ToolMeta[];
}

export const categories: CategoryMeta[] = [
  {
    id: 'encoding',
    name: 'Encoding',
    tagline: 'Convert text between common encoding formats.',
    tools: [
      {
        slug: 'base64',
        name: 'Base64 Encode / Decode',
        description: 'Encode text to Base64 or decode it back, with full UTF-8 support.',
      },
      {
        slug: 'url',
        name: 'URL Encode / Decode',
        description: 'Percent-encode strings for URLs and decode existing ones.',
      },
      {
        slug: 'html-entities',
        name: 'HTML Entity Encode / Decode',
        description: 'Escape HTML special characters and turn entities back into text.',
      },
      {
        slug: 'unicode',
        name: 'Unicode Encode / Decode',
        description: 'Convert text to and from Unicode escapes, code points and HTML entities.',
      },
      {
        slug: 'charset',
        name: 'Charset Converter (UTF-8 ↔ Legacy)',
        description: 'Convert UTF-8 text to and from Shift_JIS, GBK, Big5, EUC-KR and more.',
      },
      {
        slug: 'native2ascii',
        name: 'Native2Ascii Converter',
        description: 'Convert native text to ASCII Unicode escapes and back, keeping letters and digits if you like.',
      },
      {
        slug: 'hex',
        name: 'Hex Encode / Decode',
        description: 'Encode text to hex bytes or decode hex back, with UTF-8, GB2312, GBK, Big5 and more.',
      },
      {
        slug: 'html-url',
        name: 'HTML + URL Encode / Decode',
        description: 'HTML-escape text and encode URL addresses, including non-ASCII characters, then decode back.',
      },
      {
        slug: 'base-encoders',
        name: 'Base58 / 62 / 85 / 91 / 100',
        description: 'Encode and decode text with Base58, Base62, Base85, Base91 and Base100 (emoji).',
      },
      {
        slug: 'morse',
        name: 'Morse Code Encode / Decode',
        description: 'Translate text to Morse code and decode Morse code back to text.',
      },
    ],
  },
  {
    id: 'encryption',
    name: 'Encryption',
    tagline: 'Hashes and symmetric encryption that never leave your browser.',
    tools: [
      {
        slug: 'hash-text',
        name: 'Hash Text',
        description: 'Hash text with MD5, SHA-1, SHA-2, SHA3 or RIPEMD160, directly in your browser.',
      },
      {
        slug: 'hash',
        name: 'Hash Generator',
        description: 'Generate MD5, SHA-1, SHA-2 and HMAC digests in one place.',
      },
      {
        slug: 'sha256',
        name: 'SHA-256 Hash',
        description: 'Generate a SHA-256 digest using the Web Crypto API.',
      },
      {
        slug: 'aes',
        name: 'AES Encrypt / Decrypt',
        description: 'AES-256-GCM encryption with a passphrase, salt and random IV.',
      },
      {
        slug: 'symmetric',
        name: 'Symmetric Encryption',
        description: 'Encrypt and decrypt with AES, DES, TripleDES, RC4 or Rabbit using a password.',
      },
      {
        slug: 'hill',
        name: 'Hill Cipher',
        description: 'Encrypt and decrypt A–Z text with a 2×2 Hill key matrix.',
      },
      {
        slug: 'rsa-key-pair',
        name: 'RSA Key Pair Generator',
        description: 'Generate a random RSA public/private PEM key pair with a custom key size.',
      },
      {
        slug: 'token-generator',
        name: 'Token Generator',
        description: 'Generate random tokens with custom character sets and a length from 1 to 1024.',
      },
    ],
  },
  {
    id: 'utilities',
    name: 'Utilities',
    tagline: 'Everyday helpers for developers.',
    tools: [
      {
        slug: 'json-formatter',
        name: 'JSON Formatter',
        description: 'Pretty-print, minify and validate JSON with instant syntax errors and line/column numbers.',
      },
      {
        slug: 'json-yaml',
        name: 'JSON ↔ YAML Converter',
        description: 'Convert JSON to YAML and YAML to JSON with live conversion and inline errors.',
      },
      {
        slug: 'xml-json',
        name: 'XML ↔ JSON Converter',
        description: 'Convert XML to JSON and JSON to XML with attributes, arrays and validation.',
      },
      {
        slug: 'base-converter',
        name: 'Base Converter (2 / 4 / 8 / 10 / 16 / 32)',
        description: 'Convert numbers between binary, quaternary, octal, decimal, hexadecimal and base-32.',
      },
      {
        slug: 'roman-numeral-converter',
        name: 'Roman Numeral Converter',
        description: 'Convert Arabic numbers to Roman numerals and back, with validation from 1 to 3999.',
      },
      {
        slug: 'bitwise',
        name: 'Bitwise Calculator (AND / OR / XOR / NOT)',
        description: 'Apply AND, OR, XOR, NOT and shifts to integers, with decimal, signed, hex and binary results.',
      },
      {
        slug: 'timestamp',
        name: 'Timestamp Converter',
        description: 'Convert Unix timestamps to dates in any time zone and back.',
      },
      {
        slug: 'uuid',
        name: 'UUID Generator',
        description: 'Generate UUIDs in different formats and custom lengths.',
      },
      {
        slug: 'qr-code',
        name: 'QR Code Generator',
        description: 'Turn text or a URL into a downloadable QR code PNG.',
      },
      {
        slug: 'calculator',
        name: 'Calculator',
        description: 'A scientific calculator with trig, logs, powers and constants.',
      },
      {
        slug: 'unit-converter',
        name: 'Unit Converter',
        description: 'Convert length, weight, temperature, area, volume and more.',
      },
      {
        slug: 'password-generator',
        name: 'Password Generator',
        description: 'Generate strong random passwords with a custom length.',
      },
      {
        slug: 'emoji-picker',
        name: 'Emoji Picker',
        description: 'Copy and paste emojis and get their unicode and code points values.',
      },
      {
        slug: 'stopwatch',
        name: 'Stopwatch',
        description: 'Monitor the duration of things with millisecond precision.',
      },
      {
        slug: 'temperature-converter',
        name: 'Temperature Converter',
        description: 'Convert between Kelvin, Celsius, Fahrenheit, Rankine, Delisle, Newton, Réaumur and Rømer.',
      },
      {
        slug: 'math-evaluator',
        name: 'Math Evaluator',
        description: 'Evaluate math expressions with functions like sqrt, cos, sin and abs.',
      },
      {
        slug: 'ipv4-subnet-calculator',
        name: 'IPv4 Subnet Calculator',
        description: 'Parse an IPv4 CIDR block and get the network address, mask, size, broadcast and more.',
      },
      {
        slug: 'ipv4-address-converter',
        name: 'IPv4 Address Converter',
        description: 'Convert an IPv4 address to decimal, hexadecimal, binary and IPv6 formats.',
      },
      {
        slug: 'ipv4-range-expander',
        name: 'IPv4 Range Expander',
        description: 'Calculate the smallest CIDR network that covers a start and end IPv4 address.',
      },
      {
        slug: 'mac-address-lookup',
        name: 'MAC Address Lookup',
        description: 'Find the vendor and manufacturer of a device from its MAC address using local IEEE OUI data.',
      },
      {
        slug: 'mac-address-generator',
        name: 'MAC Address Generator',
        description: 'Generate random MAC addresses with a custom quantity, prefix, case and separator.',
      },
      {
        slug: 'ipv6-ula-generator',
        name: 'IPv6 ULA Generator',
        description: 'Generate a local IPv6 ULA from the current timestamp and a MAC address according to RFC 4193.',
      },
      {
        slug: 'process-port-commands',
        name: 'Process & Port Commands',
        description:
          'Copy-ready commands to list processes, map ports to processes and check port usage on Linux, macOS and Windows.',
      },
    ],
  },
  {
    id: 'color',
    name: 'Color',
    tagline: 'Pick colors and explore ready-made web color palettes.',
    tools: [
      {
        slug: 'color-palette',
        name: 'Online Color Palette',
        description: 'Pick from an 18 × 12 color grid and preview any hex, rgb or hsl color code.',
      },
      {
        slug: 'color-combinations',
        name: 'Web Color Combinations',
        description: 'Browse web color palettes grouped by primary hue and by mood, with one-click hex copy.',
      },
      {
        slug: 'traditional',
        name: 'British & American Traditional Colors',
        description: 'Browse British Standard BS 381 and US FS 595C traditional colors with names, codes and hex values.',
      },
      {
        slug: 'image-picker',
        name: 'Image Color Picker',
        description: 'Upload an image to extract its dominant colors and a full palette, with click-to-copy hex values.',
      },
      {
        slug: 'web-safe',
        name: 'Web Safe Colors',
        description: 'Browse web-safe colors by family with hex and RGB values, including earth, soft and grayscale sets.',
      },
      {
        slug: 'color-selector',
        name: 'Web Color Selector',
        description: 'Pick a CSS named color from circular swatches and preview it full width with names, hex and RGB.',
      },
      {
        slug: 'hsv-picker',
        name: 'HSV Color Picker',
        description: 'Pick a color with hue presets, a brightness bar and a hue–saturation panel; read and look up hex, RGB and HSV.',
      },
    ],
  },
  {
    id: 'calendar',
    name: 'Calendar',
    tagline: 'Browse months with week rows and UK, US or Chinese public holidays.',
    href: '/calendar/',
    tools: [
      {
        slug: 'calendar',
        name: 'Calendar',
        description:
          'Step through months and years with UK, US or China holidays, Chinese lunar dates and a traditional daily almanac.',
      },
    ],
  },
  {
    id: 'exchange',
    name: 'Exchange Rates',
    tagline: 'Convert and compare currencies with daily exchange rates.',
    href: '/exchange/rate/',
    tools: [
      {
        slug: 'rate',
        name: 'Currency Converter',
        description: 'Convert between 160+ currencies and compare their rates in one table.',
      },
    ],
  },
  {
    id: 'text',
    name: 'Text',
    tagline: 'Compare, count and analyze text.',
    tools: [
      {
        slug: 'diff',
        name: 'Text Compare',
        description: 'Compare two texts line by line with word-level highlighting in a side-by-side or inline view.',
      },
      {
        slug: 'text-statistics',
        name: 'Text Statistics',
        description: 'Get character, word and line counts plus the byte size of a text.',
      },
      {
        slug: 'case-converter',
        name: 'Case Converter',
        description: 'Convert a string between lowercase, uppercase, camelCase, snake_case and ten other formats.',
      },
      {
        slug: 'numeronym-generator',
        name: 'Numeronym Generator',
        description: 'Abbreviate a word with numbers, like i18n for internationalization.',
      },
      {
        slug: 'string-obfuscator',
        name: 'String Obfuscator',
        description: 'Mask the middle of a secret, IBAN or token while keeping the first and last characters recognizable.',
      },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    tagline: 'Common SQL and NoSQL commands for six mainstream databases.',
    href: '/database/sql/',
    tools: [
      {
        slug: 'sql',
        name: 'Database Cheat Sheet',
        description:
          'Select fields, sort rows, modify data and manage indexes with copy-ready commands for six mainstream databases.',
      },
    ],
  },
  {
    id: 'languages',
    name: 'Languages',
    tagline: 'Compare syntax, memory management and concurrency across ten mainstream languages.',
    href: '/languages/',
    tools: [
      {
        slug: 'cheat-sheet',
        name: 'Programming Language Cheat Sheet',
        description:
          'Compare variables, control flow, memory, threads, coroutines and pointers across ten mainstream languages.',
      },
    ],
  },
  {
    id: 'geo',
    name: 'Geo IP',
    tagline: 'Look up the location, ISP and network details of any IPv4 or IPv6 address.',
    href: '/geo/ip-lookup/',
    tools: [
      {
        slug: 'ip-lookup',
        name: 'IP Lookup',
        description:
          'Find the country, region, city, ISP, ASN and timezone of an IP address, or detect your own public IP.',
      },
    ],
  },
];

export function getCategory(id: string): CategoryMeta | undefined {
  return categories.find((category) => category.id === id);
}
