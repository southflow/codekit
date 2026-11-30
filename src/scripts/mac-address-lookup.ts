import ouiData from 'oui-data';

const vendors = ouiData as Record<string, string>;

export function normalizeMacAddress(input: string): string | null {
  const value = input.trim();
  const plain = /^[0-9a-f]{12}$/i.test(value);
  const separated = /^[0-9a-f]{2}([:-])(?:[0-9a-f]{2}\1){4}[0-9a-f]{2}$/i.test(value);
  const dotted = /^(?:[0-9a-f]{4}\.){2}[0-9a-f]{4}$/i.test(value);

  if (!plain && !separated && !dotted) return null;
  return value.replace(/[:.-]/g, '').toUpperCase();
}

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
