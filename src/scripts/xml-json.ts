import { XMLBuilder, XMLParser, XMLValidator } from 'fast-xml-parser';

const PARSER_OPTIONS = {
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  textNodeName: '#text',
  parseAttributeValue: true,
  parseTagValue: true,
  trimValues: true,
  allowBooleanAttributes: true,
};

const BUILDER_OPTIONS = {
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  format: true,
  indentBy: '  ',
  suppressEmptyNode: false,
};

/** Parse XML into a pretty-printed JSON string. Throws on invalid XML. */
export function xmlToJson(xml: string): string {
  const result = XMLValidator.validate(xml);
  if (result !== true) {
    const err = (result as { err?: { msg?: string; line?: number; col?: number } }).err;
    const where = err?.line ? ` (line ${err.line}, column ${err.col ?? 1})` : '';
    throw new Error(`Invalid XML: ${err?.msg ?? 'syntax error'}${where}`);
  }
  const parsed = new XMLParser(PARSER_OPTIONS).parse(xml);
  return JSON.stringify(parsed, null, 2);
}

/** Build an XML string from a JSON object. Throws on invalid JSON or non-object roots. */
export function jsonToXml(json: string): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch (e) {
    throw new Error(`Invalid JSON: ${e instanceof Error ? e.message : 'parse error'}`);
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('The JSON root must be an object (for example { "root": { ... } }).');
  }
  const xml = new XMLBuilder(BUILDER_OPTIONS).build(parsed);
  return xml.replace(/\s+$/, '');
}
