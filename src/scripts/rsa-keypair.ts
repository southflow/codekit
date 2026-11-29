export const MIN_BITS = 256;
export const MAX_BITS = 16384;
export const STEP_MIN_BITS = 512;
export const DEFAULT_BITS = 2048;

export const BITS_ERROR = 'Bits should be 256 <= bits <= 16384 and be a multiple of 8';

export function validateBits(raw: string): string | null {
  if (!/^\d+$/.test(raw)) return BITS_ERROR;
  const bits = Number(raw);
  if (bits < MIN_BITS || bits > MAX_BITS || bits % 8 !== 0) return BITS_ERROR;
  return null;
}

export function stepBits(raw: string, delta: number): string {
  const bits = /^\d+$/.test(raw) ? Number(raw) : DEFAULT_BITS;
  return String(Math.min(MAX_BITS, Math.max(STEP_MIN_BITS, bits + delta)));
}

export interface RsaKeyPairPem {
  publicKey: string;
  privateKey: string;
}

function toPem(der: ArrayBuffer, label: string): string {
  const bytes = new Uint8Array(der);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  const body = (btoa(binary).match(/.{1,64}/g) ?? []).join('\n');
  return `-----BEGIN ${label}-----\n${body}\n-----END ${label}-----`;
}

export async function generateRsaKeyPair(bits: number): Promise<RsaKeyPairPem> {
  const pair = await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: bits,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  );
  const [publicDer, privateDer] = await Promise.all([
    crypto.subtle.exportKey('spki', pair.publicKey),
    crypto.subtle.exportKey('pkcs8', pair.privateKey),
  ]);
  return {
    publicKey: toPem(publicDer, 'PUBLIC KEY'),
    privateKey: toPem(privateDer, 'PRIVATE KEY'),
  };
}
