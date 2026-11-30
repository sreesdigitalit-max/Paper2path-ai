import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  FileCheck2,
  Loader2,
  Plus,
  Quote,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';
import {
  ActionPriority,
  ActionStep,
  ActiveDocumentState,
  CitizenTask,
  SampleDocument,
  ScreenId,
  SupportedLanguage,
} from '../types/document';
import { LanguageSelector } from './LanguageSelector';
import { PrototypeNotice } from './PrototypeNotice';

interface GuidanceScreenProps {
  activeDocument: ActiveDocumentState;
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  tasks: CitizenTask[];
  onAddActionStep: (
    step: ActionStep,
    documentId: string,
    documentTitle: string
  ) => void;
  onRetryAiAnalysis: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const PRIORITY_LABELS: Record<
  ActionPriority,
  { text: string; icon: typeof AlertTriangle; className: string }
> = {
  urgent: {
    text: 'Priority 1 · Do First',
    icon: AlertTriangle,
    className: 'text-[var(--color-warning-ink)]',
  },
  important: {
    text: 'Important Step',
    icon: CheckCircle2,
    className: 'text-[var(--color-accent)]',
  },
  helpful: {
    text: 'Helpful Note',
    icon: CheckCircle2,
    className: 'text-[var(--color-ink-secondary)]',
  },
};

export function GuidanceScreen({
  activeDocument,
  language,
  onLanguageChange,
  tasks,
  onAddActionStep,
  onRetryAiAnalysis,
  onNavigate,
}: GuidanceScreenProps) {
  const t = UI_TRANSLATIONS[language];

  if (activeDocument.kind === 'uploaded-pdf') {
    const { pdf } = activeDocument;
    const aiAnalysis = pdf.aiAnalysisByLang[language];

    const isAiStepSaved = (stepId: string) =>
      tasks.some((task) => task.id === `step-${pdf.id}-${stepId}`);

    return (
      <div className="space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[var(--color-accent)]">
              Uploaded PDF Document · {pdf.fileName}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1">
              {t.guidanceTitle}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('understanding')}
            className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[var(--color-border-hairline)] hover:bg-[var(--color-surface-subtle)] text-sm font-semibold text-[var(--color-ink)] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to {t.understandingTitle}</span>
          </button>
        </div>

        {pdf.extractionStatus !== 'extracted' && (
          <section className="rounded-3xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-6 sm:p-8 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="w-6 h-6 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1.5 text-[var(--color-warning-ink)]">
                <h2 className="text-xl font-bold">No Extracted Text Available for Guidance</h2>
                <p className="text-base leading-relaxed">
                  {pdf.extractionStatus === 'no-selectable-text'
                    ? t.ocrUnavailableBody
                    : pdf.errorMessage ?? 'Unable to read selectable text from this PDF.'}
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('upload')}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-base font-semibold cursor-pointer"
              >
                Upload Another PDF
              </button>
            </div>
          </section>
        )}

        {pdf.extractionStatus === 'extracted' && (
          <>
            <LanguageSelector
              language={language}
              onChange={onLanguageChange}
              compact
            />

            {pdf.aiStatus === 'analyzing' && (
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
                    Preparing Action Checklist...
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-0.5">
                    Translating and organizing action steps strictly from your extracted PDF text.
                  </p>
                </div>
              </section>
            )}

            {pdf.aiStatus === 'error' && (
              <section
                role="alert"
                className="rounded-3xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className="w-6 h-6 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5 text-[var(--color-warning-ink)]">
                    <h2 className="text-xl font-bold">AI Action Guidance Failed</h2>
                    <p className="text-base leading-relaxed">
                      {pdf.aiError ??
                        'Gemini AI analysis failed. Sample guidance is never shown in place of your uploaded file.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onRetryAiAnalysis}
                  className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-base font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Retry AI Analysis</span>
                </button>
              </section>
            )}

            {aiAnalysis && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Ordered Action Checklist */}
                <section
                  aria-labelledby="ai-checklist-heading"
                  className="lg:col-span-7 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-7 space-y-5"
                >
                  <div>
                    <h2
                      id="ai-checklist-heading"
                      className="text-xl font-bold text-[var(--color-ink)]"
                    >
                      {t.priorityChecklistHeading}
                    </h2>
                    <p className="text-base text-[var(--color-ink-secondary)] mt-1">
                      Ordered steps generated solely from your PDF text. Tap &ldquo;Save to My
                      Actions&rdquo; to track any step.
                    </p>
                  </div>

                  {aiAnalysis.actionChecklist.length > 0 ? (
                    <ol className="divide-y divide-[var(--color-border-hairline)]">
                      {aiAnalysis.actionChecklist.map((step) => {
                        const priorityInfo = PRIORITY_LABELS[step.priority];
                        const PriorityIcon = priorityInfo.icon;
                        const saved = isAiStepSaved(step.id);

                        return (
                          <li key={step.id} className="py-5 first:pt-1 last:pb-1 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                              <span
                                className={`inline-flex items-center gap-1.5 font-semibold ${priorityInfo.className}`}
                              >
                                <PriorityIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>
                                  Step {step.order} · {priorityInfo.text}
                                </span>
                              </span>

                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-warning-ink)]">
                                <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>
                                  {t.supportedBadge} · {t.notVerifiedBadge}
                                </span>
                              </span>
                            </div>

                            <div>
                              <h3 className="text-lg font-bold text-[var(--color-ink)]">
                                {step.title}
                              </h3>
                              <p className="text-base text-[var(--color-ink-secondary)] mt-1 leading-relaxed">
                                {step.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                              {step.deadlineSupportedByDoc && step.deadlineText ? (
                                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-ink)] tabular-nums">
                                  <Calendar
                                    className="w-4 h-4 text-[var(--color-accent)]"
                                    aria-hidden="true"
                                  />
                                  <span>Deadline from document: {step.deadlineText}</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 text-[var(--color-ink-muted)]">
                                  <Calendar className="w-4 h-4" aria-hidden="true" />
                                  <span>Not specified in the document.</span>
                                </span>
                              )}
                            </div>

                            {step.supportingSentence && (
                              <div className="rounded-xl bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] p-3.5">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-ink-muted)] mb-1">
                                  <Quote
                                    className="w-3.5 h-3.5 text-[var(--color-accent)]"
                                    aria-hidden="true"
                                  />
                                  <span>{t.originalTextLabel}</span>
                                </div>
                                <blockquote className="text-sm text-[var(--color-ink)] leading-relaxed italic">
                                  &ldquo;{step.supportingSentence}&rdquo;
                                </blockquote>
                              </div>
                            )}

                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  onAddActionStep(step, pdf.id, pdf.fileName)
                                }
                                disabled={saved}
                                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                                  saved
                                    ? 'bg-[var(--color-surface-subtle)] text-[var(--color-accent)] border border-[var(--color-border-hairline)] cursor-default'
                                    : 'bg-white hover:bg-[var(--color-surface-subtle)] text-[var(--color-ink)] border border-[var(--color-border-hairline)]'
                                }`}
                              >
                                {saved ? (
                                  <>
                                    <Check className="w-4 h-4" aria-hidden="true" />
                                    <span>Saved in My Actions</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="w-4 h-4" aria-hidden="true" />
                                    <span>Save to My Actions</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  ) : (
                    <p className="text-base text-[var(--color-ink-secondary)]">
                      No specific required actions were specified in the document.
                    </p>
                  )}
                </section>

                {/* Supporting Documents + Official Verification Notice */}
                <div className="lg:col-span-5 space-y-6">
                  <section
                    aria-labelledby="ai-docs-heading"
                    className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-7"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <FileCheck2
                        className="w-5 h-5 text-[var(--color-accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <h2
                        id="ai-docs-heading"
                        className="text-xl font-bold text-[var(--color-ink)]"
                      >
                        {t.requiredDocsHeading}
                      </h2>
                    </div>
                    <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mb-4">
                      Only documents explicitly named in your uploaded PDF appear here.
                    </p>

                    {aiAnalysis.supportingDocumentsMentioned.length > 0 ? (
                      <ul className="divide-y divide-[var(--color-border-hairline)]">
                        {aiAnalysis.supportingDocumentsMentioned.map((doc, idx) => (
                          <li key={idx} className="py-4 first:pt-1 last:pb-1 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-base font-bold text-[var(--color-ink)]">
                                {doc.name}
                              </p>
                              <span className="text-xs font-semibold text-[var(--color-accent)] shrink-0">
                                {doc.requirementType === 'explicitly_required'
                                  ? 'Explicitly Requested'
                                  : 'Conditional Option'}
                              </span>
                            </div>
                            {doc.note && (
                              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                                {doc.note}
                              </p>
                            )}
                            <div className="rounded-lg bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] p-2.5 text-xs text-[var(--color-ink-secondary)]">
                              <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink-muted)] mr-1">
                                <Quote className="w-3 h-3" aria-hidden="true" />
                                Original text:
                              </span>
                              <span className="italic">&ldquo;{doc.supportingSentence}&rdquo;</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-base text-[var(--color-ink-muted)] italic">
                        Not specified in the document.
                      </p>
                    )}
                  </section>

                  <section
                    aria-labelledby="ai-verification-heading"
                    className="rounded-3xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-6 sm:p-7 space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <ShieldAlert
                        className="w-6 h-6 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h2
                          id="ai-verification-heading"
                          className="text-lg font-bold text-[var(--color-warning-ink)]"
                        >
                          {t.unverifiedHeading}
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--color-warning-ink)] mt-1 leading-relaxed">
                          <strong>{t.notVerifiedBadge}:</strong> Information above was extracted
                          from your PDF text only. PAPER2PATH AI has NOT verified office addresses,
                          visiting hours, or scheme eligibility against any official government
                          portal. Please confirm with the issuing office before travelling.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            )}
          </>
        )}

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('understanding')}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-white hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] text-base font-semibold text-[var(--color-ink)] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span>Back to {t.understandingTitle}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('actions')}
            className="min-h-[56px] px-7 py-3.5 rounded-2xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-lg font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>Go to {t.myActionsTitle}</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  // Fictional Sample Document Guidance View
  const document = activeDocument.sample;

  const isStepSaved = (stepId: string) =>
    tasks.some((task) => task.id === `step-${document.id}-${stepId}`);

  const getRequirementLabel = (
    status: SampleDocument['requiredDocuments'][number]['requirementStatus']
  ) => {
    if (status === 'explicitly_required') return 'Explicitly Requested';
    if (status === 'mandatory_if_chosen_option') return 'Required for Bank Option Only';
    return 'Not Specified as Mandatory';
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[var(--color-warning-ink)]">
            Fictional Sample Data · {document.title}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] mt-1">
            {t.guidanceTitle}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('understanding')}
          className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[var(--color-border-hairline)] hover:bg-[var(--color-surface-subtle)] text-sm font-semibold text-[var(--color-ink)] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Explanation</span>
        </button>
      </div>

      <PrototypeNotice
        language={language}
        customMessage="Fictional Sample Data Only: Action steps and document notes below come from a pre-written fictional sample letter. Official-source verification is not connected."
      />

      {/* Main 2-Column Layout on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Prioritised Checklist */}
        <section
          aria-labelledby="priority-checklist-heading"
          className="lg:col-span-7 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-7 space-y-5"
        >
          <div>
            <h2
              id="priority-checklist-heading"
              className="text-xl font-bold text-[var(--color-ink)]"
            >
              {t.priorityChecklistHeading}
            </h2>
            <p className="text-base text-[var(--color-ink-secondary)] mt-1">
              Follow these steps in order. Tap &ldquo;Save to My Actions&rdquo; on any step you
              want to track.
            </p>
          </div>

          <ol className="divide-y divide-[var(--color-border-hairline)]">
            {document.actionSteps.map((step) => {
              const priorityInfo = PRIORITY_LABELS[step.priority];
              const PriorityIcon = priorityInfo.icon;
              const saved = isStepSaved(step.id);
              const isVerified = step.verification === 'supported_by_document';

              return (
                <li key={step.id} className="py-5 first:pt-1 last:pb-1 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${priorityInfo.className}`}
                    >
                      <PriorityIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Step {step.order} · {priorityInfo.text}
                      </span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isVerified
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-warning-ink)]'
                      }`}
                    >
                      {isVerified ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isVerified ? t.supportedBadge : t.notVerifiedBadge}
                      </span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-ink)]">
                      {step.title}
                    </h3>
                    <p className="text-base text-[var(--color-ink-secondary)] mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Deadline: shown ONLY when supported by document */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    {step.deadlineSupportedByDoc && step.deadlineText ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-ink)] tabular-nums">
                        <Calendar className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                        <span>Deadline from letter: {step.deadlineText}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[var(--color-ink-muted)]">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>Not specified in the document.</span>
                      </span>
                    )}
                  </div>

                  {!isVerified && (
                    <div className="rounded-xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] px-3.5 py-2.5 flex items-start gap-2 text-sm text-[var(--color-warning-ink)]">
                      <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>{t.notVerifiedBadge}:</strong> {step.verificationNote}
                      </span>
                    </div>
                  )}

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        onAddActionStep(step, document.id, document.title)
                      }
                      disabled={saved}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[var(--color-surface-subtle)] text-[var(--color-accent)] border border-[var(--color-border-hairline)] cursor-default'
                          : 'bg-white hover:bg-[var(--color-surface-subtle)] text-[var(--color-ink)] border border-[var(--color-border-hairline)]'
                      }`}
                    >
                      {saved ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Saved in My Actions</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Save to My Actions</span>
                        </>
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right Column: Explicitly Mentioned Documents + Unverified Warnings */}
        <div className="lg:col-span-5 space-y-6">
          <section
            aria-labelledby="required-docs-heading"
            className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <FileCheck2 className="w-5 h-5 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
              <h2
                id="required-docs-heading"
                className="text-xl font-bold text-[var(--color-ink)]"
              >
                {t.requiredDocsHeading}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mb-4">
              Items are marked as mandatory only where explicitly stated in the sample letter.
            </p>

            <ul className="divide-y divide-[var(--color-border-hairline)]">
              {document.requiredDocuments.map((reqDoc) => {
                const isVerified = reqDoc.verification === 'supported_by_document';
                return (
                  <li key={reqDoc.id} className="py-4 first:pt-1 last:pb-1 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-base font-bold text-[var(--color-ink)]">
                        {reqDoc.name}
                      </p>
                      <span
                        className={`text-xs font-semibold shrink-0 inline-flex items-center gap-1 ${
                          isVerified
                            ? 'text-[var(--color-accent)]'
                            : 'text-[var(--color-warning-ink)]'
                        }`}
                      >
                        {!isVerified && (
                          <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{getRequirementLabel(reqDoc.requirementStatus)}</span>
                      </span>
                    </div>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                      {reqDoc.note}
                    </p>
                    <p className="text-sm font-semibold text-[var(--color-accent)]">
                      {reqDoc.bringCopy}
                    </p>
                    <div className="rounded-lg bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] p-2.5 text-xs text-[var(--color-ink-secondary)]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink-muted)] mr-1">
                        <Quote className="w-3 h-3" aria-hidden="true" />
                        Original text:
                      </span>
                      <span className="italic">{reqDoc.supportingSentence}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section
            aria-labelledby="unverified-heading"
            className="rounded-3xl bg-[var(--color-warning-surface)] border border-[var(--color-warning-border)] p-6 sm:p-7 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <ShieldAlert
                className="w-6 h-6 text-[var(--color-warning-ink)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h2
                  id="unverified-heading"
                  className="text-lg font-bold text-[var(--color-warning-ink)]"
                >
                  {t.unverifiedHeading}
                </h2>
                <p className="text-sm text-[var(--color-warning-ink)] mt-0.5">
                  The details below are not specified in the sample letter and have not been
                  verified from an official government portal:
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 pt-1 text-sm sm:text-base text-[var(--color-warning-ink)]">
              {document.unverifiedNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span aria-hidden="true" className="font-bold">
                    •
                  </span>
                  <span>
                    <strong>{t.notVerifiedBadge}:</strong> {note}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Bottom CTA to My Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('understanding')}
          className="min-h-[52px] px-5 py-3 rounded-xl bg-white hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] text-base font-semibold text-[var(--color-ink)] inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Back to Explanation</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('actions')}
          className="min-h-[56px] px-7 py-3.5 rounded-2xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-lg font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <span>Go to {t.myActionsTitle}</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
