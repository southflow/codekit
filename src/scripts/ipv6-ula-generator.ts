import SHA1 from 'crypto-js/sha1';
import { normalizeMacAddress } from './mac-address';

export interface Ipv6UlaInfo {
  ula: string;
  firstRoutableBlock: string;
  lastRoutableBlock: string;
}

export function generateIpv6Ula(macAddress: string, timestamp = Date.now()): Ipv6UlaInfo | null {
  if (normalizeMacAddress(macAddress) === null) return null;

  const hex40bit = SHA1(String(timestamp) + macAddress).toString().substring(30);
  const prefix = `fd${hex40bit.substring(0, 2)}:${hex40bit.substring(2, 6)}:${hex40bit.substring(6)}`;

  return {
    ula: `${prefix}::/48`,
    firstRoutableBlock: `${prefix}:0::/64`,
    lastRoutableBlock: `${prefix}:ffff::/64`,
  };
}
