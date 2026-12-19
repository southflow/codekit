import { diffArrays, diffWords, diffWordsWithSpace } from 'diff';

export type SegmentType = 'same' | 'add' | 'del';

export interface DiffSegment {
  value: string;
  type: SegmentType;
}

export interface DiffSide {
  lineNo: number | null;
  segments: DiffSegment[];
}

export type DiffRowKind = 'same' | 'change' | 'del' | 'add';

export interface DiffRow {
  kind: DiffRowKind;
  left: DiffSide | null;
  right: DiffSide | null;
}

export interface DiffStats {
  additions: number;
  deletions: number;
}

export interface DiffResult {
  rows: DiffRow[];
  stats: DiffStats;
}

export interface DiffOptions {
  ignoreCase?: boolean;
  ignoreWhitespace?: boolean;
}

const toLines = (text: string): string[] =>
  text === '' ? [] : text.replace(/\r\n?/g, '\n').split('\n');

/** Word-level segments for a replaced line, split for the left and right columns. */
const splitLine = (oldLine: string, newLine: string, options: DiffOptions) => {
  const parts = options.ignoreWhitespace
    ? diffWords(oldLine, newLine, { ignoreCase: options.ignoreCase })
    : diffWordsWithSpace(oldLine, newLine, { ignoreCase: options.ignoreCase });
  const left: DiffSegment[] = [];
  const right: DiffSegment[] = [];

  for (const part of parts) {
    if (!part.added) {
      left.push({ value: part.value, type: part.removed ? 'del' : 'same' });
    }
    if (!part.removed) {
      right.push({ value: part.value, type: part.added ? 'add' : 'same' });
    }
  }

  return { left, right };
};

/**
 * Compare two texts line by line. Removed and added blocks are paired up, and
 * paired lines get a word-level diff so only the changed words are emphasised.
 */
export function computeDiff(oldText: string, newText: string, options: DiffOptions = {}): DiffResult {
  const oldLines = toLines(oldText);
  const newLines = toLines(newText);
  const normalizeLine = (line: string) => {
    let normalized = line;
    if (options.ignoreWhitespace) normalized = normalized.replace(/\s/g, '');
    if (options.ignoreCase) normalized = normalized.toLowerCase();
    return normalized;
  };
  const parts = diffArrays(oldLines, newLines, {
    comparator: (oldLine, newLine) => normalizeLine(oldLine) === normalizeLine(newLine),
  });

  const rows: DiffRow[] = [];
  let oldNo = 1;
  let newNo = 1;
  let removed: string[] = [];
  let added: string[] = [];

  const flush = () => {
    const pairs = Math.min(removed.length, added.length);

    for (let i = 0; i < pairs; i += 1) {
      const { left, right } = splitLine(removed[i], added[i], options);
      rows.push({
        kind: 'change',
        left: { lineNo: oldNo, segments: left },
        right: { lineNo: newNo, segments: right },
      });
      oldNo += 1;
      newNo += 1;
    }

    for (let i = pairs; i < removed.length; i += 1) {
      rows.push({
        kind: 'del',
        left: { lineNo: oldNo, segments: [{ value: removed[i], type: 'del' }] },
        right: null,
      });
      oldNo += 1;
    }

    for (let i = pairs; i < added.length; i += 1) {
      rows.push({
        kind: 'add',
        left: null,
        right: { lineNo: newNo, segments: [{ value: added[i], type: 'add' }] },
      });
      newNo += 1;
    }

    removed = [];
    added = [];
  };

  for (const part of parts) {
    if (part.removed) {
      removed.push(...part.value);
    } else if (part.added) {
      added.push(...part.value);
    } else {
      flush();
      for (let i = 0; i < part.value.length; i += 1) {
        rows.push({
          kind: 'same',
          left: { lineNo: oldNo, segments: [{ value: oldLines[oldNo - 1], type: 'same' }] },
          right: { lineNo: newNo, segments: [{ value: newLines[newNo - 1], type: 'same' }] },
        });
        oldNo += 1;
        newNo += 1;
      }
    }
  }
  flush();

  const stats = rows.reduce<DiffStats>(
    (acc, row) => {
      if (row.kind === 'add') acc.additions += 1;
      else if (row.kind === 'del') acc.deletions += 1;
      else if (row.kind === 'change') {
        acc.additions += 1;
        acc.deletions += 1;
      }
      return acc;
    },
    { additions: 0, deletions: 0 },
  );

  return { rows, stats };
}
