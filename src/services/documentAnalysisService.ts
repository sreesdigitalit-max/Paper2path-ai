import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import {
  DocumentAnalysisRequest,
  DocumentAnalysisResponse,
  GeminiDocumentAnalysis,
  SupportedLanguage,
} from '../types/document';
import { extractTextFromPdf } from './pdfExtractionService';

export async function requestGeminiDocumentAnalysis(
  extractedText: string,
  language: SupportedLanguage
): Promise<GeminiDocumentAnalysis> {
  let response: Response;
  try {
    response = await fetch('/api/analyze-document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        extractedText,
        language,
      }),
    });
  } catch {
    throw new Error(
      'Could not reach the analysis server. Please check your connection and try again.'
    );
  }

  let data: { analysis?: GeminiDocumentAnalysis; error?: string } | null = null;
  try {
    data = (await response.json()) as {
      analysis?: GeminiDocumentAnalysis;
      error?: string;
    };
  } catch {
    throw new Error(
      `Analysis server returned an unexpected response (HTTP ${response.status}).`
    );
  }

  if (!response.ok || !data?.analysis) {
    throw new Error(
      data?.error ??
        `AI document analysis failed (HTTP ${response.status}). Your extracted PDF text is still available below.`
    );
  }

  return data.analysis;
}

export interface DocumentAnalysisProvider {
  analyze(request: DocumentAnalysisRequest): Promise<DocumentAnalysisResponse>;
}

/**
 * Coordinates real client-side PDF extraction + server-side Gemini AI analysis
 * for uploaded PDFs, while keeping fictional sample demonstrations separate.
 */
export class PdfAndGeminiDocumentService implements DocumentAnalysisProvider {
  async analyze(
    request: DocumentAnalysisRequest
  ): Promise<DocumentAnalysisResponse> {
    if (request.sourceType === 'uploaded-pdf' && request.file) {
      const pdfResult = await extractTextFromPdf(request.file);
      return {
        activeDocument: {
          kind: 'uploaded-pdf',
          pdf: pdfResult,
        },
        sourceMode: 'pdf-gemini-live',
      };
    }

    const selectedSample =
      SAMPLE_DOCUMENTS.find((doc) => doc.id === request.sampleId) ??
      SAMPLE_DOCUMENTS[0];

    return {
      activeDocument: {
        kind: 'sample',
        sample: selectedSample,
      },
      sourceMode: 'fictional-sample',
    };
  }
}

export const documentAnalysisService = new PdfAndGeminiDocumentService();
