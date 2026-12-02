export const CASE_FORMATS = [
  { id: 'lowercase', label: 'Lowercase' },
  { id: 'uppercase', label: 'Uppercase' },
  { id: 'camelcase', label: 'Camelcase' },
  { id: 'capitalcase', label: 'Capitalcase' },
  { id: 'constantcase', label: 'Constantcase' },
  { id: 'dotcase', label: 'Dotcase' },
  { id: 'headercase', label: 'Headercase' },
  { id: 'nocase', label: 'Nocase' },
  { id: 'paramcase', label: 'Paramcase' },
  { id: 'pascalcase', label: 'Pascalcase' },
  { id: 'pathcase', label: 'Pathcase' },
  { id: 'sentencecase', label: 'Sentencecase' },
  { id: 'snakecase', label: 'Snakecase' },
  { id: 'mockingcase', label: 'Mockingcase' },
] as const;

export type CaseFormat = (typeof CASE_FORMATS)[number]['id'];

function words(value: string): string[] {
  const separated = value
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2');
  return separated.match(/[\p{L}\p{N}]+/gu) ?? [];
}

function capitalize(word: string): string {
  const [first = '', ...rest] = Array.from(word.toLowerCase());
  return first.toUpperCase() + rest.join('');
}

function mockingCase(value: string): string {
  return value.replace(/[\p{L}\p{N}]+/gu, (word) =>
    Array.from(word)
      .map((character, index) => (index % 2 === 0 ? character.toUpperCase() : character.toLowerCase()))
      .join(''),
  );
}

export function convertCase(value: string, format: CaseFormat): string {
  const parts = words(value);
  const lower = parts.map((part) => part.toLowerCase());
  const capital = parts.map(capitalize);

  switch (format) {
    case 'lowercase':
      return value.toLowerCase();
    case 'uppercase':
      return value.toUpperCase();
    case 'camelcase':
      return lower.length > 0 ? lower[0] + capital.slice(1).join('') : '';
    case 'capitalcase':
      return capital.join(' ');
    case 'constantcase':
      return lower.join('_').toUpperCase();
    case 'dotcase':
      return lower.join('.');
    case 'headercase':
      return capital.join('-');
    case 'nocase':
      return lower.join(' ');
    case 'paramcase':
      return lower.join('-');
    case 'pascalcase':
      return capital.join('');
    case 'pathcase':
      return lower.join('/');
    case 'sentencecase':
      return capitalize(lower.join(' '));
    case 'snakecase':
      return lower.join('_');
    case 'mockingcase':
      return mockingCase(value);
  }
}
