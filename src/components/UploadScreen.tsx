import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  Lock,
  Upload,
  X,
} from 'lucide-react';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';
import { UI_TRANSLATIONS } from '../data/translations';
import {
  formatFileSize,
  isImageFile,
  isPdfFile,
} from '../services/pdfExtractionService';
import { SupportedLanguage } from '../types/document';
import { PrototypeNotice } from './PrototypeNotice';

interface UploadScreenProps {
  language: SupportedLanguage;
  isExtracting: boolean;
  onSelectSample: (sampleId: string) => void;
  onExtractPdf: (file: File) => Promise<void>;
}

export function UploadScreen({
  language,
  isExtracting,
  onSelectSample,
  onExtractPdf,
}: UploadScreenProps) {
  const t = UI_TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFilePicked = (file: File | undefined) => {
    setFileError(null);
    if (!file) return;

    if (!isPdfFile(file)) {
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      if (isImageFile(file)) {
        setFileError(
          `You selected an image file ("${file.name}"). Image text reading (OCR) is not yet available in this stage. Please choose a PDF document with selectable text, or explore one of the fictional sample letters below.`
        );
      } else {
        setFileError(
          `Unsupported file type ("${file.name}"). Please choose a PDF (.pdf) document.`
        );
      }
      return;
    }

    if (file.size === 0) {
      setSelectedFile(null);
      setFileError(
        `The file "${file.name}" is empty (0 bytes). Please select a valid PDF document.`
      );
      return;
    }

    setSelectedFile(file);
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRunExtraction = async () => {
    if (!selectedFile || isExtracting) return;
    await onExtractPdf(selectedFile);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
          {t.uploadTitle}
        </h1>
        <p className="mt-2 text-base sm:text-lg text-[var(--color-ink-secondary)] max-w-2xl">
          {t.uploadSubtitle}
        </p>
      </div>

      {/* Main Responsive Split: PDF Picker + Simple Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: PDF Upload & Real Text Extraction */}
        <section
          aria-labelledby="upload-picker-heading"
          className="lg:col-span-7 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <h2
              id="upload-picker-heading"
              className="text-xl font-bold text-[var(--color-ink)]"
            >
              1. Select a PDF Document to Extract Text
            </h2>
            <p className="text-base text-[var(--color-ink-secondary)] mt-1">
              Supported in this stage: PDF files (.pdf) containing selectable text.
            </p>

            <input
              ref={fileInputRef}
              id="document-file-input"
              type="file"
              accept=".pdf,application/pdf"
              className="sr-only"
              onChange={(e) => handleFilePicked(e.target.files?.[0])}
            />

            {!selectedFile ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFilePicked(e.dataTransfer.files?.[0]);
                }}
                className={`mt-5 rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition-colors duration-150 ${
                  isDragging
                    ? 'border-[var(--color-accent)] bg-[var(--color-surface-subtle)]'
                    : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)]'
                }`}
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--color-surface-subtle)] flex items-center justify-center mb-4">
                  <Upload className="w-7 h-7 text-[var(--color-accent)]" aria-hidden="true" />
                </div>

                <p className="text-lg font-semibold text-[var(--color-ink)]">
                  Tap below to choose a PDF from your device
                </p>
                <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-1">
                  Or drag and drop a PDF file here
                </p>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-5 min-h-[52px] px-6 py-3 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors duration-150 cursor-pointer"
                >
                  <Upload className="w-5 h-5" aria-hidden="true" />
                  <span>Choose PDF Document</span>
                </button>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[var(--color-surface-subtle)] flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 text-[var(--color-accent)]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-[var(--color-ink)] truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-sm text-[var(--color-ink-muted)] tabular-nums">
                        PDF Document · {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearSelectedFile}
                    disabled={isExtracting}
                    aria-label="Remove selected PDF"
                    className="min-w-[44px] min-h-[44px] rounded-xl border border-[var(--color-border-hairline)] bg-white hover:bg-[var(--color-surface-subtle)] flex items-center justify-center text-[var(--color-ink-secondary)] cursor-pointer disabled:opacity-50"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                  Your PDF text will be extracted in your browser and analyzed by Gemini AI to
                  explain it in your chosen language. No sample data will be shown in place of
                  your file.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleRunExtraction}
                    disabled={isExtracting}
                    className="min-h-[52px] px-6 py-3 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isExtracting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        <span>Extracting PDF Text...</span>
                      </>
                    ) : (
                      <>
                        <span>Extract & Analyze PDF</span>
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isExtracting}
                    className="min-h-[52px] px-5 py-3 rounded-xl bg-white hover:bg-[var(--color-surface-subtle)] text-[var(--color-ink)] border border-[var(--color-border-hairline)] text-base font-medium cursor-pointer disabled:opacity-50"
                  >
                    Choose Another PDF
                  </button>
                </div>
              </div>
            )}

            {fileError && (
              <div
                role="alert"
                className="mt-4 rounded-xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-4 flex items-start gap-2.5 text-sm sm:text-base text-[var(--color-warning-ink)]"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{fileError}</span>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--color-border-hairline)] flex items-center gap-2.5 text-sm text-[var(--color-ink-secondary)]">
            <Lock className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <span>
              Your privacy matters: PDFs are processed strictly in your browser memory and are
              never saved or shared.
            </span>
          </div>
        </section>

        {/* Right: Simple Instructions */}
        <aside
          aria-labelledby="upload-tips-heading"
          className="lg:col-span-5 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <h2
              id="upload-tips-heading"
              className="text-xl font-bold text-[var(--color-ink)]"
            >
              What Works in This Stage
            </h2>
            <p className="text-base text-[var(--color-ink-secondary)] mt-1">
              Clear expectations before you upload a file.
            </p>

            <ol className="mt-6 space-y-5">
              {[
                {
                  step: '01',
                  title: 'Digital PDFs with selectable text',
                  desc: 'Official PDFs downloaded from government websites or emails will have their real text extracted immediately.',
                },
                {
                  step: '02',
                  title: 'Scanned PDFs & photos need OCR (coming later)',
                  desc: 'If your PDF is a scanned image with no selectable text, the app will let you know honestly that OCR is not yet available.',
                },
                {
                  step: '03',
                  title: 'Fictional samples remain separate',
                  desc: 'To preview how plain-language AI summaries and action checklists will work later, open one of the sample letters below.',
                },
              ].map((tip) => (
                <li key={tip.step} className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-xl bg-[var(--color-surface-subtle)] text-[var(--color-accent)] font-bold text-sm tabular-nums flex items-center justify-center shrink-0">
                    {tip.step}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-[var(--color-ink)]">{tip.title}</p>
                    <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-0.5 leading-relaxed">
                      {tip.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--color-border-hairline)] flex items-center gap-2 text-sm text-[var(--color-ink-muted)]">
            <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
            <span>Works on phones, tablets, and desktop computers.</span>
          </div>
        </aside>
      </div>

      {/* Fictional Sample Documents Section (Strictly Separate) */}
      <section
        aria-labelledby="sample-docs-heading"
        className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8"
      >
        <div className="mb-5">
          <h2
            id="sample-docs-heading"
            className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]"
          >
            {t.sampleSectionTitle}
          </h2>
          <p className="text-base text-[var(--color-ink-secondary)] mt-1">
            {t.sampleSectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAMPLE_DOCUMENTS.map((doc) => (
            <div
              key={doc.id}
              className="rounded-2xl bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                  {doc.documentType} · Fictional Sample
                </p>
                <h3 className="text-lg font-bold text-[var(--color-ink)] mt-1.5 leading-snug">
                  {doc.title}
                </h3>
                <p className="text-sm text-[var(--color-ink-muted)] mt-1">
                  {doc.issuingAuthority}
                </p>
                <p className="text-base text-[var(--color-ink-secondary)] mt-3 leading-relaxed">
                  {doc.summaryPreview}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--color-border-hairline)]">
                <button
                  type="button"
                  onClick={() => onSelectSample(doc.id)}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                >
                  <span>Open Sample Document</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PrototypeNotice language={language} />
    </div>
  );
}
