export type ScreenId = 'home' | 'upload' | 'understanding' | 'guidance' | 'actions';

export type SupportedLanguage = 'en' | 'ml' | 'hi' | 'ta' | 'kn';

export type VerificationStatus = 'supported_by_document' | 'not_verified';

export type FindingCategory = 'date' | 'reference' | 'requirement' | 'amount';

export type ActionPriority = 'urgent' | 'important' | 'helpful';

export type StructuredDetailId =
  | 'title_purpose'
  | 'reference_number'
  | 'letter_date'
  | 'submission_deadline'
  | 'amounts_mentioned'
  | 'required_actions'
  | 'supporting_documents'
  | 'contact_help';

export interface StructuredDetailItem {
  id: StructuredDetailId;
  label: string;
  value: string;
  supportingSentence: string;
  foundInDocument: boolean;
}

export interface KeyFinding {
  id: string;
  category: FindingCategory;
  label: string;
  value: string;
  plainNote: string;
  originalTextExcerpt: string;
  documentSection: string;
  verification: VerificationStatus;
}

export interface ActionStep {
  id: string;
  order: number;
  priority: ActionPriority;
  title: string;
  description: string;
  deadlineText?: string;
  deadlineSupportedByDoc: boolean;
  supportingSentence?: string;
  verification: VerificationStatus;
  verificationNote: string;
}

export interface RequiredDocumentItem {
  id: string;
  name: string;
  note: string;
  requirementStatus:
    | 'mandatory_if_chosen_option'
    | 'explicitly_required'
    | 'optional_suggestion';
  bringCopy: string;
  supportingSentence: string;
  verification: VerificationStatus;
}

export interface SampleDocument {
  id: string;
  title: string;
  documentType: string;
  issuingAuthority: string;
  referenceNumber: string;
  issueDate: string;
  summaryPreview: string;
  isFictionalSample: true;
  plainExplanation: Record<SupportedLanguage, string>;
  structuredDetails: StructuredDetailItem[];
  keyFindings: KeyFinding[];
  actionSteps: ActionStep[];
  requiredDocuments: RequiredDocumentItem[];
  unverifiedNotes: string[];
  fullOriginalTranscript: string;
}

export interface ExtractedPdfPage {
  pageNumber: number;
  text: string;
}

export type PdfExtractionStatus = 'extracted' | 'no-selectable-text' | 'error';

export interface GeminiSupportingDocMention {
  name: string;
  requirementType: 'explicitly_required' | 'conditional_option';
  note: string;
  supportingSentence: string;
}

export interface GeminiDocumentAnalysis {
  language: SupportedLanguage;
  plainLanguageExplanation: string;
  details: StructuredDetailItem[];
  actionChecklist: ActionStep[];
  supportingDocumentsMentioned: GeminiSupportingDocMention[];
  officialVerificationStatus: 'not_verified_from_official_source';
}

export type AiAnalysisStatus = 'idle' | 'analyzing' | 'succeeded' | 'error';

export interface UploadedPdfDocument {
  id: string;
  fileName: string;
  fileSizeLabel: string;
  pageCount: number;
  characterCount: number;
  extractionStatus: PdfExtractionStatus;
  extractedText: string;
  pages: ExtractedPdfPage[];
  errorMessage?: string;
  aiStatus: AiAnalysisStatus;
  aiAnalysisByLang: Partial<Record<SupportedLanguage, GeminiDocumentAnalysis>>;
  aiError?: string;
}

export type ActiveDocumentState =
  | { kind: 'sample'; sample: SampleDocument }
  | { kind: 'uploaded-pdf'; pdf: UploadedPdfDocument };

export interface CitizenTask {
  id: string;
  documentId: string;
  documentTitle: string;
  title: string;
  notes: string;
  deadlineText?: string;
  deadlineSupportedByDoc: boolean;
  status: 'pending' | 'completed';
  priority: ActionPriority;
  verification: VerificationStatus;
}

export interface DocumentAnalysisRequest {
  sourceType: 'sample' | 'uploaded-pdf';
  sampleId?: string;
  file?: File;
  language: SupportedLanguage;
}

export interface DocumentAnalysisResponse {
  activeDocument: ActiveDocumentState;
  sourceMode: 'fictional-sample' | 'pdf-gemini-live';
}
