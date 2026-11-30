import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/translations';
import { SupportedLanguage } from '../types/document';

interface LanguageSelectorProps {
  language: SupportedLanguage;
  onChange: (lang: SupportedLanguage) => void;
  compact?: boolean;
}

export function LanguageSelector({
  language,
  onChange,
  compact = false,
}: LanguageSelectorProps) {
  const t = UI_TRANSLATIONS[language];

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.languageSectionTitle}>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-secondary)] mr-1">
          <Globe className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
          <span>{t.languageSectionTitle}:</span>
        </span>
        {LANGUAGE_OPTIONS.map((opt) => {
          const isSelected = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => onChange(opt.code)}
              aria-pressed={isSelected}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 border transition-colors duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
                  : 'bg-white text-[var(--color-ink)] border-[var(--color-border-hairline)] hover:bg-[var(--color-surface-subtle)]'
              }`}
            >
              {opt.nativeName}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <section
      aria-labelledby="language-selector-heading"
      className="bg-white rounded-2xl border border-[var(--color-border-hairline)] p-5 sm:p-6"
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-subtle)] flex items-center justify-center shrink-0">
          <Globe className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
        </div>
        <div>
          <h2
            id="language-selector-heading"
            className="text-lg font-bold text-[var(--color-ink)]"
          >
            {t.languageSectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-0.5">
            {t.languageHelper}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {LANGUAGE_OPTIONS.map((opt) => {
          const isSelected = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => onChange(opt.code)}
              aria-pressed={isSelected}
              className={`min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer flex flex-col justify-center ${
                isSelected
                  ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
                  : 'bg-[var(--color-canvas)] text-[var(--color-ink)] border-[var(--color-border-hairline)] hover:bg-[var(--color-surface-subtle)]'
              }`}
            >
              <span className="text-base font-semibold leading-snug whitespace-nowrap">
                {opt.nativeName}
              </span>
              <span
                className={`text-xs mt-0.5 whitespace-nowrap ${
                  isSelected ? 'text-emerald-100' : 'text-[var(--color-ink-muted)]'
                }`}
              >
                {opt.nameEnglish}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
