import { Check, CheckCircle2, Plus, X } from 'lucide-react';
import { useRef, useState } from 'react';

export function SubtaskList({
  taskId,
  subtasks,
  taskCompleted,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
  onCompleteParentTask,
}) {
  const [newStep, setNewStep] = useState('');
  const inputRef = useRef(null);

  const completedCount = subtasks.filter((s) => s.completed).length;
  const allDone = subtasks.length > 0 && completedCount === subtasks.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = newStep.trim();
    if (!trimmed) return;
    onAddSubtask(taskId, trimmed);
    setNewStep('');
    // Keep cursor ready for the next micro-step
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  return (
    <div className="mt-3 border-t border-slate-100 pt-3 dark:border-zinc-800/80 animate-fade-in">
      {subtasks.length > 0 && (
        <ul className="space-y-1.5 mb-2.5">
          {subtasks.map((sub) => (
            <li
              key={sub.id}
              className="group/sub flex items-center gap-2.5 rounded-lg px-2 py-1 hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              <button
                type="button"
                onClick={() => onToggleSubtask(taskId, sub.id)}
                aria-label={
                  sub.completed
                    ? `Segna "${sub.title}" come da fare`
                    : `Segna "${sub.title}" come completato`
                }
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all ${
                  sub.completed
                    ? 'border-emerald-500 bg-emerald-500 text-white animate-check-pop dark:border-emerald-500 dark:bg-emerald-500'
                    : 'border-slate-300 bg-white hover:border-indigo-400 dark:border-zinc-600 dark:bg-zinc-900 dark:hover:border-indigo-400'
                }`}
              >
                {sub.completed && <Check className="h-2.5 w-2.5 stroke-[3]" />}
              </button>

              <span
                onClick={() => onToggleSubtask(taskId, sub.id)}
                className={`flex-1 cursor-pointer text-xs sm:text-[13px] leading-snug transition-colors ${
                  sub.completed
                    ? 'text-slate-400 line-through dark:text-zinc-500'
                    : 'text-slate-700 dark:text-zinc-200'
                }`}
              >
                {sub.title}
              </span>

              <button
                type="button"
                onClick={() => onDeleteSubtask(taskId, sub.id)}
                aria-label={`Elimina micro-step "${sub.title}"`}
                className="opacity-0 group-hover/sub:opacity-100 focus:opacity-100 rounded p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-rose-500 dark:text-zinc-500 dark:hover:bg-zinc-700 dark:hover:text-rose-400 transition-all"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {allDone && !taskCompleted && (
        <div className="mb-2.5 flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/80 px-2.5 py-1.5 text-xs text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300 animate-fade-in">
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            Tutti i micro-step completati!
          </span>
          <button
            type="button"
            onClick={() => onCompleteParentTask(taskId)}
            className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 transition-colors shrink-0"
          >
            Completa task
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1">
          <Plus className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            ref={inputRef}
            type="text"
            value={newStep}
            onChange={(e) => setNewStep(e.target.value)}
            placeholder="Aggiungi micro-step e premi Invio..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15 dark:border-zinc-700/80 dark:bg-zinc-900/70 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-indigo-500 dark:focus:bg-zinc-900 transition-all"
          />
        </div>
        {newStep.trim() && (
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors"
          >
            Aggiungi
          </button>
        )}
      </form>
    </div>
  );
}
