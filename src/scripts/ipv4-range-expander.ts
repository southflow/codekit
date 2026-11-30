import { ipv4ToString, parseIpv4 } from './ipv4-subnet';

export interface Ipv4RangeExpansion {
  oldStartAddress: string;
  newStartAddress: string;
  oldEndAddress: string;
  newEndAddress: string;
  oldAddressCount: number;
  newAddressCount: number;
  cidr: string;
}

export function expandIpv4Range(startInput: string, endInput: string): Ipv4RangeExpansion | null {
  const start = parseIpv4(startInput);
  const end = parseIpv4(endInput);
  if (start === null || end === null || start > end) return null;

  let prefix = 32;
  let differingBits = (start ^ end) >>> 0;
  while (differingBits > 0) {
    prefix -= 1;
    differingBits = differingBits >>> 1;
  }

  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (start & mask) >>> 0;
  const newAddressCount = 2 ** (32 - prefix);
  const broadcast = network + newAddressCount - 1;
  const newStartAddress = ipv4ToString(network);

  return {
    oldStartAddress: ipv4ToString(start),
    newStartAddress,
    oldEndAddress: ipv4ToString(end),
    newEndAddress: ipv4ToString(broadcast),
    oldAddressCount: end - start + 1,
    newAddressCount,
    cidr: `${newStartAddress}/${prefix}`,
  };
}
