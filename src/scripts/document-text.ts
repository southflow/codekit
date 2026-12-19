import type { MsDocBlock } from '@file-viewer/doc';

export const MAX_DOCUMENT_SIZE = 10 * 1024 * 1024;

const extensionOf = (filename: string) => filename.split('.').pop()?.toLowerCase() ?? '';

const decodeCsv = async (file: File) => {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let encoding = 'utf-8';

  if (bytes[0] === 0xff && bytes[1] === 0xfe) encoding = 'utf-16le';
  else if (bytes[0] === 0xfe && bytes[1] === 0xff) encoding = 'utf-16be';

  const text = new TextDecoder(encoding, { fatal: true }).decode(bytes).replace(/^\uFEFF/, '');
  if (text.includes('\0')) throw new Error('This does not look like a text-based CSV file.');
  return text;
};

const extractPdf = async (file: File) => {
  const pdfjs = await import('pdfjs-dist');
  const pdfWorker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker.default;

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  try {
    const document = await loadingTask.promise;
    const pages: string[] = [];

    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      const text = content.items
        .filter((item) => 'str' in item)
        .map((item) => {
          if (!('str' in item)) return '';
          return `${item.str}${'hasEOL' in item && item.hasEOL ? '\n' : ' '}`;
        })
        .join('')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();

      if (text) pages.push(`--- Page ${pageNumber} ---\n${text}`);
      page.cleanup();
    }

    if (pages.length === 0) {
      throw new Error('No selectable text was found in this PDF. Image-only PDFs are not supported.');
    }

    return pages.join('\n\n');
  } finally {
    await loadingTask.destroy();
  }
};

const extractDocBlocks = (blocks: MsDocBlock[]): string[] =>
  blocks.flatMap((block) => {
    if (block.type === 'paragraph') return block.text ? [block.text] : [];
    if (block.type === 'attachments') return [];

    return block.rows.map((row) =>
      row.cells
        .map((cell) => {
          if (cell.blocks?.length) return extractDocBlocks(cell.blocks).join('\n');
          return cell.paragraphs.map((paragraph) => paragraph.text).filter(Boolean).join('\n');
        })
        .join('\t'),
    );
  });

const extractLegacyDoc = async (file: File) => {
  const { parseMsDoc } = await import('@file-viewer/doc');
  const parsed = parseMsDoc(await file.arrayBuffer());
  return extractDocBlocks(parsed.blocks).join('\n');
};

const extractDocx = async (file: File) => {
  const mammoth = await import('mammoth');
  const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return result.value;
};

const extractSpreadsheet = async (file: File) => {
  const XLSX = await import('xlsx');
  const workbook = XLSX.read(await file.arrayBuffer(), { type: 'array' });

  return workbook.SheetNames.map((sheetName) => {
    const csv = XLSX.utils.sheet_to_csv(workbook.Sheets[sheetName], { blankrows: true });
    return `--- Sheet: ${sheetName} ---\n${csv}`;
  }).join('\n\n');
};

export async function extractTextFromFile(file: File): Promise<string> {
  if (file.size > MAX_DOCUMENT_SIZE) {
    throw new Error(`Files must be 10 MiB or smaller. This file is ${(file.size / 1024 / 1024).toFixed(1)} MiB.`);
  }

  switch (extensionOf(file.name)) {
    case 'pdf':
      return extractPdf(file);
    case 'doc':
      return extractLegacyDoc(file);
    case 'docx':
      return extractDocx(file);
    case 'xls':
    case 'xlsx':
      return extractSpreadsheet(file);
    case 'csv':
      return decodeCsv(file);
    default:
      throw new Error('Choose a PDF, DOC, DOCX, XLS, XLSX, or CSV file.');
  }
}
