export function toNumeronym(word: string): string {
  const chars = Array.from(word);
  if (chars.length < 3) return word;
  return `${chars[0]}${chars.length - 2}${chars[chars.length - 1]}`;
}

export function numeronymize(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return trimmed.split(/\s+/).map(toNumeronym).join(' ');
}
