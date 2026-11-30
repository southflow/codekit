export function normalizeMacAddress(input: string): string | null {
  const value = input.trim();
  const plain = /^[0-9a-f]{12}$/i.test(value);
  const separated = /^[0-9a-f]{2}([:-])(?:[0-9a-f]{2}\1){4}[0-9a-f]{2}$/i.test(value);
  const dotted = /^(?:[0-9a-f]{4}\.){2}[0-9a-f]{4}$/i.test(value);

  if (!plain && !separated && !dotted) return null;
  return value.replace(/[:.-]/g, '').toUpperCase();
}
