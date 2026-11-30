import { Info } from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';
import { SupportedLanguage } from '../types/document';

interface PrototypeNoticeProps {
  language: SupportedLanguage;
  customMessage?: string;
}

export function PrototypeNotice({ language, customMessage }: PrototypeNoticeProps) {
  const t = UI_TRANSLATIONS[language];

  return (
    <div
      role="note"
      className="rounded-2xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-3"
    >
      <Info
        className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <div className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
        <p className="font-semibold text-[var(--color-ink)]">{t.prototypeNoticeTitle}</p>
        <p className="mt-0.5">{customMessage ?? t.prototypeNoticeBody}</p>
      </div>
    </div>
  );
}
