export type Rates = Record<string, number>;

/** Convert an amount using a rates table keyed by currency code. */
export function convert(
  amount: number,
  rates: Rates,
  base: string,
  target: string,
): number | null {
  const from = rates[base];
  const to = rates[target];
  if (!from || !to) return null;
  return (amount * to) / from;
}

/** How many `target` units one `base` unit buys. */
export function rateBetween(rates: Rates, base: string, target: string): number | null {
  return convert(1, rates, base, target);
}

/** Compact number for rates (up to six significant digits). */
export function formatRate(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format(value);
}

/** Money formatted in the target currency, e.g. $1,234.50 or ¥1,000. */
export function formatCurrency(value: number, code: string): string {
  if (!Number.isFinite(value)) return '—';
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).format(value);
  } catch {
    return `${formatRate(value)} ${code}`;
  }
}
