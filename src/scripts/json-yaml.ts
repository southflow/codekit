import { dump, load } from 'js-yaml';

/** Parse JSON text and return YAML. */
export function jsonToYaml(text: string): string {
  const value = JSON.parse(text);
  return dump(value, { indent: 2, lineWidth: -1, noRefs: true });
}

/** Parse YAML text and return pretty-printed JSON. */
export function yamlToJson(text: string): string {
  if (!text.trim()) return 'null';
  const value = load(text);
  if (value === undefined) return 'null';
  return JSON.stringify(value, null, 2);
}
