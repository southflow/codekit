import ouiData from 'oui-data';
import { normalizeMacAddress } from './mac-address';

const vendors = ouiData as Record<string, string>;

export function lookupMacAddress(input: string): string | null {
  const mac = normalizeMacAddress(input);
  if (mac === null) return null;

  return (
    vendors[mac.substring(0, 9)] ??
    vendors[mac.substring(0, 7)] ??
    vendors[mac.substring(0, 6)] ??
    'Unknown vendor for this address'
  );
}
