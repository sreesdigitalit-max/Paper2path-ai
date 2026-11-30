import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Copy,
  FileText,
  Hash,
  IndianRupee,
  Loader2,
  Lock,
  Quote,
  RefreshCw,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/translations';
import {
  ActiveDocumentState,
  FindingCategory,
  ScreenId,
  StructuredDetailItem,
  SupportedLanguage,
} from '../types/document';
import { LanguageSelector } from './LanguageSelector';
import { PrototypeNotice } from './PrototypeNotice';

interface UnderstandingScreenProps {
  activeDocument: ActiveDocumentState;
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  onSelectSample: (sampleId: string) => void;
  onRetryAiAnalysis: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const CATEGORY_META: Record<
  FindingCategory,
  { label: string; icon: typeof Calendar }
> = {
  date: { label: 'Important Date', icon: Calendar },
  reference: { label: 'Reference Number', icon: Hash },
  requirement: { label: 'Key Requirement', icon: ClipboardList },
  amount: { label: 'Amount / Fee', icon: IndianRupee },
};

function StructuredDetailsGrid({
  details,
  largeText,
  originalTextLabel,
  foundLabel,
}: {
  details: StructuredDetailItem[];
  largeText: boolean;
  originalTextLabel: string;
  foundLabel: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {details.map((item, index) => (
        <article
          key={item.id}
          className={`bg-white rounded-2xl border border-[var(--color-border-hairline)] p-5 sm:p-6 flex flex-col justify-between space-y-3.5 ${
            index === 0 ? 'lg:col-span-2' : ''
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[var(--color-ink-muted)]">
              <span className="font-semibold text-[var(--color-accent)] tabular-nums">
                {String(index + 1).padStart(2, '0')}. {item.label}
              </span>
              <span>{item.foundInDocument ? foundLabel : 'Not specified'}</span>
            </div>

            <p
              className={`mt-2 font-bold leading-snug tabular-nums ${
                item.foundInDocument
                  ? 'text-[var(--color-ink)]'
                  : 'text-[var(--color-ink-muted)] italic font-medium'
              } ${largeText ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'}`}
            >
              {item.value}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ink-muted)] mb-1">
              <Quote className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>{originalTextLabel}</span>
            </div>
            {item.foundInDocument ? (
              <blockquote className="text-sm sm:text-base text-[var(--color-ink)] leading-relaxed italic">
                &ldquo;{item.supportingSentence}&rdquo;
              </blockquote>
            ) : (
              <p className="text-sm text-[var(--color-ink-muted)]">
                Not specified in the document.
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function UnderstandingScreen({
  activeDocument,
  language,
  onLanguageChange,
  onSelectSample,
  onRetryAiAnalysis,
  onNavigate,
}: UnderstandingScreenProps) {
  const t = UI_TRANSLATIONS[language];
  const [largeText, setLargeText] = useState(false);
  const [showFullTranscript, setShowFullTranscript] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  const selectedLangObj = LANGUAGE_OPTIONS.find((l) => l.code === language);

  if (activeDocument.kind === 'uploaded-pdf') {
    const { pdf } = activeDocument;
    const aiAnalysis = pdf.aiAnalysisByLang[language];

    const handleCopyExtracted = async () => {
      if (!pdf.extractedText) return;
      try {
        await navigator.clipboard.writeText(pdf.extractedText);
        setCopiedText(true);
        window.setTimeout(() => setCopiedText(false), 2000);
      } catch {
        setCopiedText(false);
      }
    };

    return (
      <div className="space-y-6 sm:space-y-8">
        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="self-start min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[var(--color-border-hairline)] hover:bg-[var(--color-surface-subtle)] text-sm font-semibold text-[var(--color-ink)] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Upload Another PDF</span>
          </button>

          <div
            role="group"
            aria-label="Reading text size"
            className="inline-flex items-center p-1 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setLargeText(false)}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                !largeText
                  ? 'bg-white text-[var(--color-ink)] shadow-xs'
                  : 'text-[var(--color-ink-secondary)]'
              }`}
            >
              Standard Text
            </button>
            <button
              type="button"
              onClick={() => setLargeText(true)}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                largeText
                  ? 'bg-white text-[var(--color-ink)] shadow-xs'
                  : 'text-[var(--color-ink-secondary)]'
              }`}
            >
              Larger Text
            </button>
          </div>
        </div>

        {/* Document Header + Verification Distinction */}
        <section
          aria-labelledby="uploaded-pdf-title"
          className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 space-y-5"
        >
          <div>
            <p className="text-sm font-medium text-[var(--color-accent)]">
              Uploaded PDF Document · Analyzed From Extracted Text Only
            </p>
            <h1
              id="uploaded-pdf-title"
              className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1.5 break-words"
            >
              {pdf.fileName}
            </h1>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[var(--color-ink-secondary)] tabular-nums">
              <span>
                <strong className="text-[var(--color-ink)]">File Size:</strong> {pdf.fileSizeLabel}
              </span>
              {pdf.pageCount > 0 && (
                <span>
                  <strong className="text-[var(--color-ink)]">Pages:</strong> {pdf.pageCount}
                </span>
              )}
              {pdf.extractionStatus === 'extracted' && (
                <span>
                  <strong className="text-[var(--color-ink)]">Extracted Characters:</strong>{' '}
                  {pdf.characterCount.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {pdf.extractionStatus === 'extracted' && (
            <div className="rounded-2xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-4 flex items-start gap-3">
              <ShieldAlert
                className="w-5 h-5 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm sm:text-base text-[var(--color-warning-ink)] leading-relaxed">
                <p className="font-semibold">{t.extractedTextNoticeTitle}</p>
                <p className="mt-0.5">{t.extractedTextNoticeBody}</p>
              </div>
            </div>
          )}

          {pdf.extractionStatus === 'extracted' && (
            <LanguageSelector
              language={language}
              onChange={onLanguageChange}
              compact
            />
          )}
        </section>

        {/* AI Loading State */}
        {pdf.extractionStatus === 'extracted' && pdf.aiStatus === 'analyzing' && (
          <section
            aria-live="polite"
            className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 flex items-center gap-4"
          >
            <Loader2
              className="w-7 h-7 text-[var(--color-accent)] animate-spin shrink-0"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)]">
                Analyzing Your Document in {selectedLangObj?.nativeName ?? 'English'}...
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-0.5">
                Gemini AI is reading only your extracted PDF text to prepare a simple explanation
                and ordered action checklist.
              </p>
            </div>
          </section>
        )}

        {/* Explicit AI Error Banner (Never masked with sample data) */}
        {pdf.extractionStatus === 'extracted' && pdf.aiStatus === 'error' && (
          <section
            role="alert"
            className="rounded-3xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-start gap-3.5">
              <AlertTriangle
                className="w-6 h-6 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1.5 text-[var(--color-warning-ink)]">
                <h2 className="text-xl font-bold">AI Document Analysis Failed</h2>
                <p className="text-base leading-relaxed">
                  {pdf.aiError ??
                    'Gemini AI could not complete analysis for this document. Your extracted text is still shown below.'}
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={onRetryAiAnalysis}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-base font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Retry AI Analysis</span>
              </button>
            </div>
          </section>
        )}

        {/* Real AI Plain-Language Explanation + 8 Structured Details */}
        {pdf.extractionStatus === 'extracted' && aiAnalysis && (
          <>
            <section
              aria-labelledby="ai-plain-explanation-heading"
              className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h2
                  id="ai-plain-explanation-heading"
                  className="text-xl font-bold text-[var(--color-ink)]"
                >
                  {t.simpleExplanationHeading}
                </h2>
                <span className="text-xs sm:text-sm font-medium text-[var(--color-ink-muted)]">
                  {selectedLangObj?.nameEnglish} ({selectedLangObj?.nativeName}) ·{' '}
                  {t.notVerifiedBadge}
                </span>
              </div>

              <p
                className={`leading-relaxed text-[var(--color-ink)] bg-[var(--color-surface-subtle)] rounded-2xl p-5 border border-[var(--color-border-hairline)] ${
                  largeText ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                }`}
              >
                {aiAnalysis.plainLanguageExplanation}
              </p>
            </section>

            <section aria-labelledby="ai-structured-details-heading" className="space-y-4">
              <div>
                <h2
                  id="ai-structured-details-heading"
                  className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]"
                >
                  Key Details Identified From Your PDF
                </h2>
                <p className="text-base text-[var(--color-ink-secondary)] mt-1">
                  Derived solely from your extracted PDF text. Dates, amounts, and reference
                  numbers are preserved verbatim, with exact supporting sentences below each item.
                </p>
              </div>

              <StructuredDetailsGrid
                details={aiAnalysis.details}
                largeText={largeText}
                originalTextLabel={t.originalTextLabel}
                foundLabel={t.supportedBadge}
              />
            </section>
          </>
        )}

        {/* Extracted Document Text Section */}
        <section
          aria-labelledby="extracted-document-text-heading"
          className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileText className="w-6 h-6 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
              <h2
                id="extracted-document-text-heading"
                className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]"
              >
                {t.extractedTextHeading}
              </h2>
            </div>

            {pdf.extractionStatus === 'extracted' && (
              <button
                type="button"
                onClick={handleCopyExtracted}
                className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl bg-[var(--color-canvas)] hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] text-sm font-semibold text-[var(--color-ink)] inline-flex items-center gap-2 cursor-pointer"
              >
                {copiedText ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>Copied Text</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>Copy Extracted Text</span>
                  </>
                )}
              </button>
            )}
          </div>

          {pdf.extractionStatus === 'extracted' && (
            <div className="rounded-2xl bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] p-5 sm:p-6">
              <pre
                className={`whitespace-pre-wrap break-words font-sans leading-relaxed text-[var(--color-ink)] ${
                  largeText ? 'text-lg sm:text-xl' : 'text-base sm:text-[17px]'
                }`}
              >
                {pdf.extractedText}
              </pre>
            </div>
          )}

          {pdf.extractionStatus === 'no-selectable-text' && (
            <div
              role="status"
              className="rounded-2xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-5 sm:p-6 flex items-start gap-3.5"
            >
              <AlertTriangle
                className="w-6 h-6 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-2 text-[var(--color-warning-ink)]">
                <h3 className="text-lg font-bold">{t.ocrUnavailableTitle}</h3>
                <p className="text-base leading-relaxed">{t.ocrUnavailableBody}</p>
                <p className="text-sm leading-relaxed">
                  Pages checked: <strong className="tabular-nums">{pdf.pageCount}</strong> ·
                  Selectable text characters found: <strong className="tabular-nums">0</strong>
                </p>
              </div>
            </div>
          )}

          {pdf.extractionStatus === 'error' && (
            <div
              role="alert"
              className="rounded-2xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-5 sm:p-6 flex items-start gap-3.5"
            >
              <AlertTriangle
                className="w-6 h-6 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-2 text-[var(--color-warning-ink)]">
                <h3 className="text-lg font-bold">Unable to Extract Text from This File</h3>
                <p className="text-base leading-relaxed">
                  {pdf.errorMessage ?? 'An unexpected error occurred while reading the PDF.'}
                </p>
              </div>
            </div>
          )}

          <div className="pt-2 flex items-center gap-2 text-sm text-[var(--color-ink-muted)]">
            <Lock className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <span>
              Your PDF is never stored permanently and is not shared with other users.
            </span>
          </div>
        </section>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-white hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] text-base font-semibold text-[var(--color-ink)] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Upload className="w-5 h-5" aria-hidden="true" />
            <span>Upload a Different PDF</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('guidance')}
            className="min-h-[56px] px-7 py-3.5 rounded-2xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-lg font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>{t.nextToGuidanceBtn}</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  // Fictional Sample Document Demonstration View
  const document = activeDocument.sample;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top Action Strip: Back + Text Comfort Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="self-start min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[var(--color-border-hairline)] hover:bg-[var(--color-surface-subtle)] text-sm font-semibold text-[var(--color-ink)] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Choose Another Document</span>
        </button>

        <div
          role="group"
          aria-label="Reading text size"
          className="inline-flex items-center p-1 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => setLargeText(false)}
            className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              !largeText
                ? 'bg-white text-[var(--color-ink)] shadow-xs'
                : 'text-[var(--color-ink-secondary)]'
            }`}
          >
            Standard Text
          </button>
          <button
            type="button"
            onClick={() => setLargeText(true)}
            className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              largeText
                ? 'bg-white text-[var(--color-ink)] shadow-xs'
                : 'text-[var(--color-ink-secondary)]'
            }`}
          >
            Larger Text
          </button>
        </div>
      </div>

      <PrototypeNotice
        language={language}
        customMessage="Fictional Sample Data Only: This is a pre-built demonstration notice, separate from uploaded PDF analysis. Official-source verification is not connected."
      />

      {/* Sample Document Quick Switcher */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Switch fictional sample document">
        <span className="text-sm font-medium text-[var(--color-ink-secondary)] mr-1">
          Fictional Sample Notice:
        </span>
        {SAMPLE_DOCUMENTS.map((sample) => {
          const isCurrent = sample.id === document.id;
          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSelectSample(sample.id)}
              aria-pressed={isCurrent}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
                  : 'bg-white text-[var(--color-ink)] border-[var(--color-border-hairline)] hover:bg-[var(--color-surface-subtle)]'
              }`}
            >
              {sample.documentType}
            </button>
          );
        })}
      </div>

      {/* Document Header + Plain-Language Explanation */}
      <section
        aria-labelledby="doc-understanding-title"
        className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 space-y-6"
      >
        <div>
          <p className="text-sm font-semibold text-[var(--color-warning-ink)]">
            Fictional Sample Data · {document.documentType} · {document.issuingAuthority}
          </p>
          <h1
            id="doc-understanding-title"
            className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1.5"
          >
            {document.title}
          </h1>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--color-ink-secondary)] tabular-nums">
            <span>
              <strong className="text-[var(--color-ink)]">Reference:</strong>{' '}
              <span className="font-[var(--font-mono)]">{document.referenceNumber}</span>
            </span>
            <span>
              <strong className="text-[var(--color-ink)]">Letter Date:</strong>{' '}
              {document.issueDate}
            </span>
          </div>
        </div>

        <div className="pt-5 border-t border-[var(--color-border-hairline)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-xl font-bold text-[var(--color-ink)]">
              {t.simpleExplanationHeading}
            </h2>
            <span className="text-xs font-medium text-[var(--color-ink-muted)]">
              Fictional sample preview in {selectedLangObj?.nameEnglish ?? 'English'} (
              {selectedLangObj?.nativeName})
            </span>
          </div>

          <p
            className={`leading-relaxed text-[var(--color-ink)] bg-[var(--color-surface-subtle)] rounded-2xl p-5 border border-[var(--color-border-hairline)] ${
              largeText ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            }`}
          >
            {document.plainExplanation[language]}
          </p>

          <LanguageSelector language={language} onChange={onLanguageChange} compact />
        </div>
      </section>

      {/* 8-Item Source-Fidelity Breakdown */}
      <section aria-labelledby="structured-details-heading" className="space-y-4">
        <div>
          <h2
            id="structured-details-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]"
          >
            Key Document Details (Fictional Sample Data)
          </h2>
          <p className="text-base text-[var(--color-ink-secondary)] mt-1">
            Dates, amounts, and reference numbers are preserved exactly as written, with the
            supporting original sentence below each item.
          </p>
        </div>

        <StructuredDetailsGrid
          details={document.structuredDetails}
          largeText={largeText}
          originalTextLabel={t.originalTextLabel}
          foundLabel={t.supportedBadge}
        />
      </section>

      {/* Additional Highlighted Findings */}
      <section aria-labelledby="important-findings-heading" className="space-y-4">
        <div>
          <h2
            id="important-findings-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]"
          >
            {t.importantDetailsHeading}
          </h2>
          <p className="text-base text-[var(--color-ink-secondary)] mt-1">
            Every detail is supported by verbatim excerpts from the sample notice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {document.keyFindings.map((finding) => {
            const meta = CATEGORY_META[finding.category];
            const Icon = meta.icon;

            return (
              <article
                key={finding.id}
                className="bg-white rounded-2xl border border-[var(--color-border-hairline)] p-5 sm:p-6 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-sm text-[var(--color-ink-muted)]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent)]">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{meta.label}</span>
                    </span>
                    <span>{t.supportedBadge}</span>
                  </div>

                  <h3 className="text-base font-semibold text-[var(--color-ink-secondary)] mt-3">
                    {finding.label}
                  </h3>
                  <p
                    className={`font-bold text-[var(--color-ink)] mt-1 tabular-nums ${
                      largeText ? 'text-2xl' : 'text-xl'
                    }`}
                  >
                    {finding.value}
                  </p>
                  <p
                    className={`text-[var(--color-ink-secondary)] mt-2 leading-relaxed ${
                      largeText ? 'text-lg' : 'text-base'
                    }`}
                  >
                    {finding.plainNote}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ink-muted)] mb-1.5">
                    <Quote className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>
                      {t.originalTextLabel} · {finding.documentSection}
                    </span>
                  </div>
                  <blockquote className="text-sm sm:text-base text-[var(--color-ink)] leading-relaxed font-normal italic">
                    {finding.originalTextExcerpt}
                  </blockquote>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Expandable Full Sample Letter Transcript */}
      <section className="bg-white rounded-2xl border border-[var(--color-border-hairline)] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowFullTranscript((prev) => !prev)}
          aria-expanded={showFullTranscript}
          className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-left hover:bg-[var(--color-canvas)] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-base font-bold text-[var(--color-ink)]">
                View Full Fictional Sample Letter Text
              </p>
              <p className="text-sm text-[var(--color-ink-muted)]">
                Read the complete fictional letter used for this breakdown
              </p>
            </div>
          </div>
          {showFullTranscript ? (
            <ChevronUp className="w-5 h-5 text-[var(--color-ink-secondary)] shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[var(--color-ink-secondary)] shrink-0" aria-hidden="true" />
          )}
        </button>

        {showFullTranscript && (
          <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[var(--color-border-hairline)]">
            <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base leading-relaxed text-[var(--color-ink)] bg-[var(--color-canvas)] p-4 sm:p-5 rounded-xl border border-[var(--color-border-hairline)]">
              {document.fullOriginalTranscript}
            </pre>
          </div>
        )}
      </section>

      {/* Bottom Navigation CTA */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="min-h-[52px] px-5 py-3 rounded-xl bg-white hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] text-base font-semibold text-[var(--color-ink)] inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Back to Upload</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('guidance')}
          className="min-h-[56px] px-7 py-3.5 rounded-2xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-lg font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <span>{t.nextToGuidanceBtn}</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
