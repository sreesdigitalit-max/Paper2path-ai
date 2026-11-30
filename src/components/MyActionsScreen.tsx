import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { UI_TRANSLATIONS } from '../data/translations';
import { CitizenTask, ScreenId, SupportedLanguage } from '../types/document';
import { PrototypeNotice } from './PrototypeNotice';

interface MyActionsScreenProps {
  language: SupportedLanguage;
  tasks: CitizenTask[];
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onAddCustomTask: (title: string, notes: string) => void;
  onResetSampleTasks: () => void;
  onNavigate: (screen: ScreenId) => void;
}

type TaskFilter = 'all' | 'pending' | 'completed';

export function MyActionsScreen({
  language,
  tasks,
  onToggleTask,
  onDeleteTask,
  onAddCustomTask,
  onResetSampleTasks,
  onNavigate,
}: MyActionsScreenProps) {
  const t = UI_TRANSLATIONS[language];
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const totalCount = tasks.length;
  const completedCount = tasks.filter((item) => item.status === 'completed').length;
  const pendingCount = totalCount - completedCount;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const visibleTasks = tasks.filter((item) => {
    if (filter === 'pending') return item.status === 'pending';
    if (filter === 'completed') return item.status === 'completed';
    return true;
  });

  const handleSubmitNew = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddCustomTask(trimmed, newNotes.trim());
    setNewTitle('');
    setNewNotes('');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            {t.myActionsTitle}
          </h1>
          <p className="mt-1.5 text-base sm:text-lg text-[var(--color-ink-secondary)]">
            Tap any task to mark it as Pending or Completed.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetSampleTasks}
          className="self-start sm:self-auto min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] text-sm font-semibold text-[var(--color-ink-secondary)] inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset Sample Tasks</span>
        </button>
      </div>

      {/* Progress Summary Card */}
      <section
        aria-labelledby="progress-summary-heading"
        className="bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 sm:p-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2
              id="progress-summary-heading"
              className="text-lg font-bold text-[var(--color-ink)]"
            >
              Your Progress
            </h2>
            <p className="text-base text-[var(--color-ink-secondary)] mt-0.5 tabular-nums">
              {completedCount} of {totalCount} actions completed · {pendingCount}{' '}
              {t.pendingLabel.toLowerCase()}
            </p>
          </div>
          <p className="text-3xl font-bold tabular-nums text-[var(--color-accent)]">
            {progressPercent}%
          </p>
        </div>

        <div
          className="w-full h-3.5 bg-[var(--color-surface-subtle)] rounded-full overflow-hidden mt-4"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Checklist completion percentage"
        >
          <div
            className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      {/* Main Layout: Task List + Add Custom Reminder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Task List */}
        <section
          aria-labelledby="tasks-list-heading"
          className="lg:col-span-8 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-5 sm:p-7 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2
              id="tasks-list-heading"
              className="text-xl font-bold text-[var(--color-ink)]"
            >
              Action Checklist
            </h2>

            {/* Filter Segmented Control */}
            <div
              role="group"
              aria-label="Filter actions by status"
              className="inline-flex items-center p-1 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] self-start sm:self-auto"
            >
              {(
                [
                  { id: 'all', label: `All (${totalCount})` },
                  { id: 'pending', label: `${t.pendingLabel} (${pendingCount})` },
                  { id: 'completed', label: `${t.completedLabel} (${completedCount})` },
                ] as { id: TaskFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap tabular-nums transition-colors cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {visibleTasks.length > 0 ? (
            <ul className="divide-y divide-[var(--color-border-hairline)]">
              {visibleTasks.map((task) => {
                const isDone = task.status === 'completed';
                return (
                  <li
                    key={task.id}
                    className="py-4 first:pt-1 last:pb-1 flex items-start justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      aria-pressed={isDone}
                      className="flex-1 min-h-[52px] flex items-start gap-3.5 text-left rounded-xl p-2 -m-2 hover:bg-[var(--color-canvas)] transition-colors cursor-pointer"
                    >
                      {isDone ? (
                        <CheckCircle2
                          className="w-7 h-7 text-[var(--color-accent)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="w-7 h-7 text-[var(--color-ink-muted)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold">
                          <span
                            className={
                              isDone
                                ? 'text-[var(--color-accent)]'
                                : 'text-[var(--color-ink-secondary)]'
                            }
                          >
                            {isDone ? t.completedLabel : t.pendingLabel}
                          </span>
                          <span aria-hidden="true" className="text-[var(--color-ink-muted)]">
                            ·
                          </span>
                          <span className="text-[var(--color-ink-muted)] truncate">
                            {task.documentTitle}
                          </span>
                        </div>

                        <p
                          className={`text-base sm:text-lg font-semibold leading-snug ${
                            isDone
                              ? 'line-through text-[var(--color-ink-muted)]'
                              : 'text-[var(--color-ink)]'
                          }`}
                        >
                          {task.title}
                        </p>

                        {task.notes && (
                          <p className="text-sm sm:text-base text-[var(--color-ink-secondary)]">
                            {task.notes}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs sm:text-sm">
                          {task.deadlineSupportedByDoc && task.deadlineText && (
                            <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink)] tabular-nums">
                              <Calendar
                                className="w-3.5 h-3.5 text-[var(--color-accent)]"
                                aria-hidden="true"
                              />
                              <span>{task.deadlineText}</span>
                            </span>
                          )}

                          {task.verification === 'not_verified' && (
                            <span className="inline-flex items-center gap-1 font-medium text-[var(--color-warning-ink)]">
                              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.notVerifiedBadge}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label={`Remove ${task.title}`}
                      className="min-w-[44px] min-h-[44px] rounded-xl text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-10 text-center space-y-3">
              <p className="text-base text-[var(--color-ink-secondary)]">
                No tasks in this view right now.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('upload')}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--color-surface-subtle)] text-[var(--color-accent)] font-semibold text-sm cursor-pointer"
              >
                Explore a Sample Document
              </button>
            </div>
          )}
        </section>

        {/* Right: Add Personal Reminder */}
        <aside
          aria-labelledby="add-task-heading"
          className="lg:col-span-4 bg-white rounded-3xl border border-[var(--color-border-hairline)] p-6 space-y-4"
        >
          <div>
            <h2
              id="add-task-heading"
              className="text-xl font-bold text-[var(--color-ink)]"
            >
              Add a Personal Reminder
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-1">
              Write down an extra step, phone call, or document you want to remember.
            </p>
          </div>

          <form onSubmit={handleSubmitNew} className="space-y-4">
            <div>
              <label
                htmlFor="new-task-title"
                className="block text-sm font-semibold text-[var(--color-ink)] mb-1.5"
              >
                What do you need to do?
              </label>
              <input
                id="new-task-title"
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Ask son to print bank statement"
                required
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
              />
            </div>

            <div>
              <label
                htmlFor="new-task-notes"
                className="block text-sm font-semibold text-[var(--color-ink)] mb-1.5"
              >
                Optional note
              </label>
              <textarea
                id="new-task-notes"
                rows={3}
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="e.g., Carry original passbook before noon"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-canvas)] border border-[var(--color-border-hairline)] text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span>Add to My Actions</span>
            </button>
          </form>
        </aside>
      </div>

      <PrototypeNotice language={language} />
    </div>
  );
}
