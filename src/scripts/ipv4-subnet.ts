export interface SubnetInfo {
  netmask: string;
  networkAddress: string;
  networkMask: string;
  networkMaskBinary: string;
  cidr: string;
  wildcardMask: string;
  networkSize: number;
  firstAddress: string;
  lastAddress: string;
  broadcastAddress: string;
  ipClass: string;
}

function octets(value: number): number[] {
  return [
    Math.floor(value / 16777216) % 256,
    Math.floor(value / 65536) % 256,
    Math.floor(value / 256) % 256,
    value % 256,
  ];
}

export function ipv4ToString(value: number): string {
  return octets(value).join('.');
}

export function parseIpv4(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = value * 256 + octet;
  }
  return value;
}

export function ipClass(ip: number): string {
  const first = octets(ip)[0];
  if (first < 128) return 'A';
  if (first < 192) return 'B';
  if (first < 224) return 'C';
  if (first < 240) return 'D';
  return 'E';
}

export function calculateSubnet(input: string): SubnetInfo | null {
  const [ipPart, maskPart] = input.trim().split('/');
  const ip = parseIpv4(ipPart ?? '');
  if (ip === null) return null;

  let prefix = 24;
  if (maskPart !== undefined) {
    if (!/^\d{1,2}$/.test(maskPart)) return null;
    prefix = Number(maskPart);
    if (prefix > 32) return null;
  }

  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ip & mask) >>> 0;
  const wildcard = ~mask >>> 0;
  const size = 2 ** (32 - prefix);
  const broadcast = network + size - 1;

  return {
    netmask: `${ipv4ToString(network)}/${prefix}`,
    networkAddress: ipv4ToString(network),
    networkMask: ipv4ToString(mask),
    networkMaskBinary: octets(mask)
      .map((octet) => octet.toString(2).padStart(8, '0'))
      .join('.'),
    cidr: `/${prefix}`,
    wildcardMask: ipv4ToString(wildcard),
    networkSize: size,
    firstAddress: ipv4ToString(size > 2 ? network + 1 : network),
    lastAddress: ipv4ToString(size > 2 ? broadcast - 1 : broadcast),
    broadcastAddress: ipv4ToString(broadcast),
    ipClass: ipClass(ip),
  };
}
