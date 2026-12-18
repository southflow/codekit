import CryptoJS from 'crypto-js';
import { sha3_512 } from 'js-sha3';

export type HashAlgo =
  | 'MD5'
  | 'SHA1'
  | 'SHA224'
  | 'SHA256'
  | 'SHA384'
  | 'SHA512'
  | 'SHA3'
  | 'RIPEMD160'
  | 'HmacMD5'
  | 'HmacSHA1'
  | 'HmacSHA224'
  | 'HmacSHA256'
  | 'HmacSHA384'
  | 'HmacSHA512';

export const HASH_ALGOS: HashAlgo[] = [
  'MD5',
  'SHA1',
  'SHA224',
  'SHA256',
  'SHA384',
  'SHA512',
  'SHA3',
  'RIPEMD160',
];

export const HASH_TEXT_ALGOS: HashAlgo[] = [
  'MD5',
  'SHA1',
  'SHA256',
  'SHA224',
  'SHA512',
  'SHA384',
  'SHA3',
  'RIPEMD160',
];

export const HMAC_ALGOS: HashAlgo[] = [
  'HmacMD5',
  'HmacSHA1',
  'HmacSHA224',
  'HmacSHA256',
  'HmacSHA384',
  'HmacSHA512',
];

export function isHmac(algo: HashAlgo): boolean {
  return algo.startsWith('Hmac');
}

/**
 * Compute a hash or HMAC digest of `message` (encoded as UTF-8).
 * For HMAC algorithms `key` is also encoded as UTF-8.
 * Returns the digest as a lowercase hex string.
 */
export function computeHash(algo: HashAlgo, message: string, key = ''): string {
  switch (algo) {
    case 'MD5':
      return CryptoJS.MD5(message).toString();
    case 'SHA1':
      return CryptoJS.SHA1(message).toString();
    case 'SHA224':
      return CryptoJS.SHA224(message).toString();
    case 'SHA256':
      return CryptoJS.SHA256(message).toString();
    case 'SHA384':
      return CryptoJS.SHA384(message).toString();
    case 'SHA512':
      return CryptoJS.SHA512(message).toString();
    case 'SHA3':
      return sha3_512(message);
    case 'RIPEMD160':
      return CryptoJS.RIPEMD160(message).toString();
    case 'HmacMD5':
      return CryptoJS.HmacMD5(message, key).toString();
    case 'HmacSHA1':
      return CryptoJS.HmacSHA1(message, key).toString();
    case 'HmacSHA224':
      return CryptoJS.HmacSHA224(message, key).toString();
    case 'HmacSHA256':
      return CryptoJS.HmacSHA256(message, key).toString();
    case 'HmacSHA384':
      return CryptoJS.HmacSHA384(message, key).toString();
    case 'HmacSHA512':
      return CryptoJS.HmacSHA512(message, key).toString();
  }
}
