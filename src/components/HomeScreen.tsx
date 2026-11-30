import {
  ArrowRight,
  CheckCircle2,
  Circle,
  FileSearch,
  ShieldCheck,
} from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';
import { CitizenTask, ScreenId, SupportedLanguage } from '../types/document';
import { BrandMark } from './BrandMark';
import { LanguageSelector } from './LanguageSelector';
import { PrototypeNotice } from './PrototypeNotice';

interface HomeScreenProps {
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  onNavigate: (screen: ScreenId) => void;
  tasks: CitizenTask[];
  onToggleTask: (taskId: string) => void;
  onOpenSampleQuickly: (sampleId: string) => void;
}

export function HomeScreen({
  language,
  onLanguageChange,
  onNavigate,
  tasks,
  onToggleTask,
  onOpenSampleQuickly,
}: HomeScreenProps) {
  const t = UI_TRANSLATIONS[language];
  const completedCount = tasks.filter((task) => task.status === 'completed').length;
  const pendingTasks = tasks.filter((task) => task.status === 'pending');

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero + Quick Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Dominant Focal Card */}
        <section
          aria-labelledby="home-welcome-heading"
          className="lg:col-span-7 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3.5 mb-5">
              <BrandMark className="w-12 h-12 shrink-0" />
              <div>
                <p className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight text-[var(--color-ink)]">
                  PAPER2PATH AI
                </p>
                <p className="text-sm sm:text-base font-medium text-[var(--color-accent)]">
                  {t.tagline}
                </p>
              </div>
            </div>

            <h1
              id="home-welcome-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-ink)] leading-[1.2] max-w-xl"
            >
              {t.welcomeHeading}
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--color-ink-secondary)] max-w-xl">
              {t.welcomeSubtext}
            </p>
          </div>

          <div className="mt-7 pt-6 border-t border-[var(--color-border-hairline)] space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('upload')}
              className="w-full sm:w-auto min-h-[56px] px-7 py-3.5 rounded-2xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-lg font-semibold inline-flex items-center justify-center gap-3 transition-colors duration-150 cursor-pointer"
            >
              <FileSearch className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{t.understandDocBtn}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--color-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                No account required
              </span>
              <span aria-hidden="true">·</span>
              <span>Documents are not stored</span>
              <span aria-hidden="true">·</span>
              <span>Free public-service prototype</span>
            </div>
          </div>
        </section>

        {/* Right Column: My Actions Summary */}
        <section
          aria-labelledby="home-my-actions-heading"
          className="lg:col-span-5 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2
                  id="home-my-actions-heading"
                  className="text-xl font-bold text-[var(--color-ink)]"
                >
                  {t.myActionsTitle}
                </h2>
                <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-0.5">
                  {t.myActionsSubtitle}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-2xl font-bold tabular-nums text-[var(--color-accent)]">
                  {completedCount}/{tasks.length}
                </p>
                <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                  {t.completedLabel}
                </p>
              </div>
            </div>

            {/* Clean Progress Bar */}
            <div
              className="w-full h-2.5 bg-[var(--color-surface-subtle)] rounded-full overflow-hidden mb-5"
              role="progressbar"
              aria-valuenow={tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Action completion progress"
            >
              <div
                className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-200"
                style={{
                  width: `${tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0}%`,
                }}
              />
            </div>

            {/* Preview of upcoming / recent tasks */}
            <div className="divide-y divide-[var(--color-border-hairline)]">
              {tasks.slice(0, 3).map((task) => {
                const isDone = task.status === 'completed';
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="w-full min-h-[56px] py-3 flex items-start gap-3 text-left hover:bg-[var(--color-canvas)] rounded-xl px-2 -mx-2 transition-colors duration-150 cursor-pointer"
                  >
                    {isDone ? (
                      <CheckCircle2
                        className="w-6 h-6 text-[var(--color-accent)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-6 h-6 text-[var(--color-ink-muted)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-base font-medium leading-snug ${
                          isDone
                            ? 'line-through text-[var(--color-ink-muted)]'
                            : 'text-[var(--color-ink)]'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--color-ink-muted)] mt-0.5">
                        {isDone ? t.completedLabel : t.pendingLabel}
                        {task.deadlineSupportedByDoc && task.deadlineText
                          ? ` · ${task.deadlineText}`
                          : ''}
                      </p>
                    </div>
                  </button>
                );
              })}

              {tasks.length === 0 && (
                <p className="py-6 text-base text-[var(--color-ink-muted)]">
                  No actions saved yet. Review a sample document to add your next steps.
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--color-border-hairline)] flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-[var(--color-ink-secondary)] tabular-nums">
              {pendingTasks.length} {t.pendingLabel.toLowerCase()}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('actions')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-surface-muted)] text-[var(--color-accent)] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
            >
              <span>{t.viewAllActions}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>

      {/* Language Selector */}
      <LanguageSelector language={language} onChange={onLanguageChange} />

      {/* Quick Sample Preview Row for Elderly / First-Time Visitors */}
      <section
        aria-labelledby="quick-examples-heading"
        className="bg-white rounded-2xl border border-[var(--color-border-hairline)] p-5 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h2
              id="quick-examples-heading"
              className="text-lg font-bold text-[var(--color-ink)]"
            >
              Common Letters You Can Try Right Now (Sample Data)
            </h2>
            <p className="text-sm text-[var(--color-ink-secondary)]">
              Tap any fictional example below to see plain-language guidance immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="self-start sm:self-auto text-sm font-semibold text-[var(--color-accent)] hover:underline whitespace-nowrap cursor-pointer min-h-[40px] inline-flex items-center gap-1"
          >
            <span>See all options</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {[
            {
              id: 'sample-pension-life-cert',
              type: 'Pension Notice',
              title: 'Senior Citizen Life Certificate',
              meta: 'Due 30.12.2026 · Fictional Sample',
            },
            {
              id: 'sample-property-tax',
              type: 'Municipal Tax',
              title: 'Property Tax & Early Rebate',
              meta: '5% rebate by 15.12.2026 · Fictional Sample',
            },
            {
              id: 'sample-electricity-subsidy',
              type: 'Utility Subsidy',
              title: 'Electricity Tariff Verification',
              meta: 'Due 10.01.2027 · Fictional Sample',
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenSampleQuickly(item.id)}
              className="min-h-[88px] p-4 rounded-xl bg-[var(--color-canvas)] hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[var(--color-accent)]">{item.type}</p>
                <p className="text-base font-semibold text-[var(--color-ink)] mt-1">
                  {item.title}
                </p>
              </div>
              <p className="text-xs text-[var(--color-ink-muted)] mt-2 tabular-nums">
                {item.meta}
              </p>
            </button>
          ))}
        </div>
      </section>

      <PrototypeNotice language={language} />
    </div>
  );
}
