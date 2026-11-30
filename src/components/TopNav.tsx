import { ScreenId, SupportedLanguage } from '../types/document';
import { UI_TRANSLATIONS } from '../data/translations';
import { BrandMark } from './BrandMark';

interface TopNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  language: SupportedLanguage;
}

export function TopNav({ activeScreen, onNavigate, language }: TopNavProps) {
  const t = UI_TRANSLATIONS[language];

  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'upload', label: t.navUpload },
    { id: 'understanding', label: t.navUnderstand },
    { id: 'guidance', label: t.navGuidance },
    { id: 'actions', label: t.navActions },
  ];

  return (
    <header className="sticky top-0 z-30 h-[52px] md:h-16 bg-white/95 backdrop-blur-md border-b border-[var(--color-border-hairline)]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-lg py-1 focus-visible:outline-2"
        >
          <BrandMark className="w-8 h-8 shrink-0" />
          <span className="font-[var(--font-display)] text-base sm:text-lg font-bold tracking-tight text-[var(--color-ink)] whitespace-nowrap">
            PAPER2PATH AI
          </span>
        </button>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--color-accent)] font-semibold'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-accent)] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
          >
            {t.understandDocBtn}
          </button>
        </div>
      </div>
    </header>
  );
}
