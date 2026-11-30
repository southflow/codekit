import { parseIpv4 } from './ipv4-subnet';

export interface Ipv4Conversion {
  decimal: number;
  hexadecimal: string;
  binary: string;
  ipv6: string;
  ipv6Short: string;
}

export function convertIpv4(input: string): Ipv4Conversion | null {
  const value = parseIpv4(input);
  if (value === null) return null;

  const hexadecimal = value.toString(16).toUpperCase().padStart(8, '0');
  const ipv6Hex = hexadecimal.toLowerCase();
  const lastGroups = `${ipv6Hex.slice(0, 4)}:${ipv6Hex.slice(4)}`;

  return {
    decimal: value,
    hexadecimal,
    binary: value.toString(2).padStart(32, '0'),
    ipv6: `0000:0000:0000:0000:0000:ffff:${lastGroups}`,
    ipv6Short: `::ffff:${lastGroups}`,
  };
}
