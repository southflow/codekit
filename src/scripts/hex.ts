import { encodeFromUtf8 } from './charset';

export interface HexEncoding {
  id: string;
  name: string;
  group: string;
}

// Character sets offered by the Hex tool. UTF-8 uses the native TextEncoder;
// the rest use the reverse-lookup encoder from charset.ts.
export const HEX_ENCODINGS: HexEncoding[] = [
  { id: 'utf-8', name: 'UTF-8', group: 'Unicode' },
  { id: 'gb2312', name: 'GB2312 (Chinese Simplified)', group: 'Chinese' },
  { id: 'gbk', name: 'GBK (Chinese Simplified)', group: 'Chinese' },
  { id: 'gb18030', name: 'GB18030 (Chinese Simplified)', group: 'Chinese' },
  { id: 'big5', name: 'Big5 (Chinese Traditional)', group: 'Chinese' },
  { id: 'shift_jis', name: 'Shift_JIS (Japanese)', group: 'Japanese' },
  { id: 'euc-jp', name: 'EUC-JP (Japanese)', group: 'Japanese' },
  { id: 'euc-kr', name: 'EUC-KR (Korean)', group: 'Korean' },
  { id: 'windows-1252', name: 'Windows-1252 (Western European)', group: 'Other' },
  { id: 'windows-1251', name: 'Windows-1251 (Cyrillic)', group: 'Other' },
  { id: 'iso-8859-7', name: 'ISO-8859-7 (Greek)', group: 'Other' },
  { id: 'windows-1256', name: 'Windows-1256 (Arabic)', group: 'Other' },
  { id: 'windows-874', name: 'Windows-874 (Thai)', group: 'Other' },
];

export const HEX_GROUPS: string[] = Array.from(new Set(HEX_ENCODINGS.map((e) => e.group)));

// Labels that the browser treats differently from their canonical form.
const ALIASES: Record<string, string> = {
  'gb2312': 'gbk',
};

export interface TextToBytesResult {
  bytes: Uint8Array;
  /** Characters the chosen encoding cannot represent. */
  unmapped: string[];
}

/** Encode text to bytes using the selected character set. */
export function textToBytes(text: string, encodingId: string): TextToBytesResult {
  if (encodingId === 'utf-8') {
    return { bytes: new TextEncoder().encode(text), unmapped: [] };
  }
  return encodeFromUtf8(text, ALIASES[encodingId] ?? encodingId);
}

/** Decode bytes to text using the selected character set. */
export function bytesToText(bytes: Uint8Array, encodingId: string): string {
  return new TextDecoder(ALIASES[encodingId] ?? encodingId, { fatal: false }).decode(bytes);
}

export { bytesToHex, hexToBytes } from './charset';
