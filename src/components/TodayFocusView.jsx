import { AlertTriangle, RotateCcw, Sparkles, Star, Target } from 'lucide-react';
import { TaskCard } from './TaskCard';

export function TodayFocusView({
  allFocusTasks,
  filteredFocusTasks,
  themes,
  hasActiveFilters,
  onResetTodayFocus,
  onToggleCompleted,
  onToggleFocus,
  onUpdateTitle,
  onUpdateEffort,
  onMoveTheme,
  onDelete,
  onMoveOrder,
  onDragStartTask,
  onDragOverTask,
  onDropOnTask,
  draggedTaskId,
  dragOverTaskId,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}) {
  const totalCount = allFocusTasks.length;
  const completedCount = allFocusTasks.filter((t) => t.completed).length;
  const isOverLimit = totalCount > 5;
  const visibleIds = filteredFocusTasks.map((t) => t.id);

  return (
    <section className="space-y-4">
      {/* Header card */}
      <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/80 via-white to-white p-4 sm:p-5 dark:border-amber-900/40 dark:from-amber-950/25 dark:via-zinc-900 dark:to-zinc-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
                  Focus di Oggi
                </h2>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    isOverLimit
                      ? 'bg-amber-100 text-amber-800 ring-1 ring-amber-300 dark:bg-amber-900/60 dark:text-amber-300 dark:ring-amber-700'
                      : 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  }`}
                >
                  {totalCount} / 5 attività
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
                Seleziona le 3–5 priorità essenziali della giornata.{' '}
                {totalCount > 0 && (
                  <span className="font-medium text-slate-700 dark:text-zinc-300">
                    ({completedCount}/{totalCount} completate)
                  </span>
                )}
              </p>
            </div>
          </div>

          {totalCount > 0 && (
            <button
              type="button"
              onClick={onResetTodayFocus}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Resetta Focus di Oggi</span>
            </button>
          )}
        </div>

        {/* Discreet warning when > 5 tasks */}
        {isOverLimit && (
          <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300 animate-fade-in">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              Hai più di 5 priorità oggi: mantieni il focus sull&apos;essenziale
            </span>
          </div>
        )}
      </div>

      {/* Task list */}
      {filteredFocusTasks.length > 0 ? (
        <div className="space-y-2.5">
          {filteredFocusTasks.map((task, idx) => (
            <TaskCard
              key={task.id}
              task={task}
              themes={themes}
              showThemeBadge={true}
              canMoveUp={idx > 0}
              canMoveDown={idx < filteredFocusTasks.length - 1}
              onToggleCompleted={onToggleCompleted}
              onToggleFocus={onToggleFocus}
              onUpdateTitle={onUpdateTitle}
              onUpdateEffort={onUpdateEffort}
              onMoveTheme={onMoveTheme}
              onDelete={onDelete}
              onMoveOrder={(id, dir) => onMoveOrder(id, dir, visibleIds)}
              onDragStartTask={onDragStartTask}
              onDragOverTask={onDragOverTask}
              onDropOnTask={onDropOnTask}
              isDragging={draggedTaskId === task.id}
              isDragOver={dragOverTaskId === task.id}
              onAddSubtask={onAddSubtask}
              onToggleSubtask={onToggleSubtask}
              onDeleteSubtask={onDeleteSubtask}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white/50 px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 dark:bg-amber-950/50 dark:text-amber-400">
            {hasActiveFilters ? (
              <Sparkles className="h-6 w-6" />
            ) : (
              <Star className="h-6 w-6" />
            )}
          </div>
          <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-zinc-100">
            {hasActiveFilters
              ? 'Nessuna attività corrisponde ai filtri attivi'
              : 'Nessuna attività nel Focus di Oggi'}
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400 max-w-sm mx-auto">
            {hasActiveFilters
              ? 'Prova a cambiare i filtri di sforzo, stato o ricerca.'
              : 'Scrivi nella barra qui sopra per aggiungere subito una priorità, oppure clicca la stella ★ su qualsiasi attività nei tuoi temi.'}
          </p>
        </div>
      )}
    </section>
  );
}
