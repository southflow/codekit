export type MacAddressCase = 'uppercase' | 'lowercase';
export type MacAddressSeparator = ':' | '-' | '.' | 'none';

export interface MacAddressGeneratorOptions {
  quantity: number;
  prefix: string;
  letterCase: MacAddressCase;
  separator: MacAddressSeparator;
}

export function generateMacAddresses(options: MacAddressGeneratorOptions): string[] | null {
  if (!Number.isInteger(options.quantity) || options.quantity < 1 || options.quantity > 100) return null;

  const prefixValue = options.prefix.trim();
  const prefixHex = prefixValue.replace(/[:.-]/g, '');
  if (
    (prefixValue !== '' && prefixHex === '') ||
    prefixHex.length > 12 ||
    prefixHex.length % 2 !== 0 ||
    !/^[0-9a-f]*$/i.test(prefixHex)
  ) {
    return null;
  }

  const prefixBytes = (prefixHex.match(/.{2}/g) ?? []).map((byte) => Number.parseInt(byte, 16));
  const randomByteCount = 6 - prefixBytes.length;
  const randomBytes = crypto.getRandomValues(new Uint8Array(options.quantity * randomByteCount));

  return Array.from({ length: options.quantity }, (_, index) => {
    const bytes = [
      ...prefixBytes,
      ...randomBytes.subarray(index * randomByteCount, (index + 1) * randomByteCount),
    ];
    let octets = bytes.map((byte) => byte.toString(16).padStart(2, '0'));
    if (options.letterCase === 'uppercase') octets = octets.map((octet) => octet.toUpperCase());

    if (options.separator === '.') {
      const compact = octets.join('');
      return [compact.slice(0, 4), compact.slice(4, 8), compact.slice(8)].join('.');
    }

    return octets.join(options.separator === 'none' ? '' : options.separator);
  });
}
