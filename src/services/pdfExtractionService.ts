import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ExtractedPdfPage, UploadedPdfDocument } from '../types/document';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const MAX_PDF_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB client-side safety limit

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function isPdfFile(file: File): boolean {
  return (
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
  );
}

export function isImageFile(file: File): boolean {
  return (
    file.type.startsWith('image/') ||
    /\.(png|jpe?g|webp|gif|bmp|heic|heif)$/i.test(file.name)
  );
}

interface TextContentItemLike {
  str?: string;
  hasEOL?: boolean;
  transform?: number[];
}

function reconstructPageText(items: unknown[]): string {
  const lines: string[] = [];
  let currentLine = '';
  let lastY: number | null = null;

  for (const rawItem of items) {
    const item = rawItem as TextContentItemLike;
    if (typeof item.str !== 'string') continue;

    const currentY =
      Array.isArray(item.transform) && typeof item.transform[5] === 'number'
        ? item.transform[5]
        : null;

    if (lastY !== null && currentY !== null && Math.abs(currentY - lastY) > 4) {
      if (currentLine.trim().length > 0) {
        lines.push(currentLine.trimEnd());
      }
      currentLine = '';
    }

    if (
      currentLine.length > 0 &&
      item.str.length > 0 &&
      !currentLine.endsWith(' ') &&
      !item.str.startsWith(' ')
    ) {
      currentLine += ' ';
    }

    currentLine += item.str;

    if (item.hasEOL) {
      if (currentLine.trim().length > 0) {
        lines.push(currentLine.trimEnd());
      }
      currentLine = '';
      lastY = null;
    } else if (currentY !== null) {
      lastY = currentY;
    }
  }

  if (currentLine.trim().length > 0) {
    lines.push(currentLine.trimEnd());
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function hasPdfHeader(buffer: ArrayBuffer): boolean {
  const bytes = new Uint8Array(buffer.slice(0, 1024));
  const headerText = new TextDecoder('ascii').decode(bytes);
  return headerText.includes('%PDF-');
}

export async function extractTextFromPdf(
  file: File
): Promise<UploadedPdfDocument> {
  const baseResult = {
    id: `pdf-${Date.now()}`,
    fileName: file.name,
    fileSizeLabel: formatFileSize(file.size),
    aiStatus: 'idle' as const,
    aiAnalysisByLang: {},
  };

  if (!isPdfFile(file)) {
    return {
      ...baseResult,
      pageCount: 0,
      characterCount: 0,
      extractionStatus: 'error',
      extractedText: '',
      pages: [],
      errorMessage: isImageFile(file)
        ? 'Image files require Optical Character Recognition (OCR), which is not available yet. Please upload a PDF with selectable text, or view a fictional sample letter below.'
        : 'Unsupported file format. Please choose a valid PDF (.pdf) document.',
    };
  }

  if (file.size === 0) {
    return {
      ...baseResult,
      pageCount: 0,
      characterCount: 0,
      extractionStatus: 'error',
      extractedText: '',
      pages: [],
      errorMessage:
        'This PDF file is empty (0 bytes). Please check the file on your device and try again.',
    };
  }

  if (file.size > MAX_PDF_SIZE_BYTES) {
    return {
      ...baseResult,
      pageCount: 0,
      characterCount: 0,
      extractionStatus: 'error',
      extractedText: '',
      pages: [],
      errorMessage:
        'This PDF is larger than 25 MB. Please select a smaller document so your browser can read it safely.',
    };
  }

  let arrayBuffer: ArrayBuffer;
  try {
    arrayBuffer = await file.arrayBuffer();
  } catch {
    return {
      ...baseResult,
      pageCount: 0,
      characterCount: 0,
      extractionStatus: 'error',
      extractedText: '',
      pages: [],
      errorMessage:
        'Your browser could not read this file. Please make sure the file is still available on your device.',
    };
  }

  if (!hasPdfHeader(arrayBuffer)) {
    return {
      ...baseResult,
      pageCount: 0,
      characterCount: 0,
      extractionStatus: 'error',
      extractedText: '',
      pages: [],
      errorMessage:
        'This file does not appear to be a valid PDF document. Please select an undamaged PDF file.',
    };
  }

  let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
  let pdfDocument: pdfjsLib.PDFDocumentProxy | null = null;
  try {
    loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      useSystemFonts: true,
    });
    pdfDocument = await loadingTask.promise;

    const totalPages = pdfDocument.numPages;
    if (totalPages === 0) {
      return {
        ...baseResult,
        pageCount: 0,
        characterCount: 0,
        extractionStatus: 'error',
        extractedText: '',
        pages: [],
        errorMessage: 'This PDF has zero pages and cannot be read.',
      };
    }

    const pages: ExtractedPdfPage[] = [];
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
      const page = await pdfDocument.getPage(pageNumber);
      const content = await page.getTextContent();
      const pageText = reconstructPageText(content.items);
      pages.push({ pageNumber, text: pageText });
      page.cleanup();
    }

    const nonEmptyPages = pages.filter((p) => p.text.length > 0);
    const combinedText = nonEmptyPages
      .map((p) =>
        totalPages > 1 ? `--- Page ${p.pageNumber} ---\n${p.text}` : p.text
      )
      .join('\n\n')
      .trim();

    if (combinedText.length === 0) {
      return {
        ...baseResult,
        pageCount: totalPages,
        characterCount: 0,
        extractionStatus: 'no-selectable-text',
        extractedText: '',
        pages,
      };
    }

    return {
      ...baseResult,
      pageCount: totalPages,
      characterCount: combinedText.length,
      extractionStatus: 'extracted',
      extractedText: combinedText,
      pages,
    };
  } catch (err) {
    const errorName =
      err instanceof Error ? err.name : '';
    const errorMsg =
      err instanceof Error ? err.message.toLowerCase() : '';

    const isPasswordProtected =
      errorName === 'PasswordException' || errorMsg.includes('password');

    return {
      ...baseResult,
      pageCount: 0,
      characterCount: 0,
      extractionStatus: 'error',
      extractedText: '',
      pages: [],
      errorMessage: isPasswordProtected
        ? 'This PDF is password-protected. Please unlock or export an unprotected PDF copy and try again.'
        : 'Could not extract text from this PDF. The file may be corrupted or use an unsupported PDF structure.',
    };
  } finally {
    if (pdfDocument) {
      await pdfDocument.cleanup().catch(() => undefined);
    }
    if (loadingTask) {
      await loadingTask.destroy().catch(() => undefined);
    }
  }
}
