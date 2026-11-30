import { CheckSquare, Compass, FileText, Home, Upload } from 'lucide-react';
import { ScreenId, SupportedLanguage } from '../types/document';
import { UI_TRANSLATIONS } from '../data/translations';

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  language: SupportedLanguage;
  pendingCount: number;
}

export function BottomNav({
  activeScreen,
  onNavigate,
  language,
  pendingCount,
}: BottomNavProps) {
  const t = UI_TRANSLATIONS[language];

  const items: { id: ScreenId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'upload', label: t.navUpload, icon: Upload },
    { id: 'understanding', label: t.navUnderstand, icon: FileText },
    { id: 'guidance', label: t.navGuidance, icon: Compass },
    { id: 'actions', label: t.navActions, icon: CheckSquare },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[58px] bg-white/95 backdrop-blur-md border-t border-[var(--color-border-hairline)]"
    >
      <div className="grid grid-cols-5 h-full max-w-lg mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors duration-150 ${
                isActive
                  ? 'text-[var(--color-accent)] font-semibold'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="relative flex items-center justify-center">
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.9} />
                {item.id === 'actions' && pendingCount > 0 && (
                  <span className="ml-0.5 text-[10px] font-bold tabular-nums text-[var(--color-accent)]">
                    {pendingCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] leading-tight mt-0.5 truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
