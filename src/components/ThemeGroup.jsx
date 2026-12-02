import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getColorConfig } from '../constants/themes';
import { TaskCard } from './TaskCard';
import { ThemeIcon } from './ThemeIcon';

export function ThemeGroup({
  theme,
  tasks,
  totalInTheme,
  completedInTheme,
  allThemes,
  isSingleThemeView = false,
  onEditTheme,
  onDeleteTheme,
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  const colors = getColorConfig(theme.color);
  const visibleIds = tasks.map((t) => t.id);

  return (
    <section className="space-y-3">
      {/* Group Header */}
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${colors.bgSoft} ${colors.text}`}
          >
            <ThemeIcon iconId={theme.icon} className="h-4 w-4" />
          </div>
          <h3
            className={`truncate font-bold tracking-tight text-slate-900 dark:text-zinc-100 ${
              isSingleThemeView ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
            }`}
          >
            {theme.name}
          </h3>
          <span
            title="Completate / Totali"
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
          >
            {completedInTheme} / {totalInTheme}
          </span>
        </div>

        {/* Theme Actions Menu (not for system Inbox) */}
        {!theme.isSystem && (
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={`Opzioni per ${theme.name}`}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 transition-colors"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full z-30 mt-1 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 animate-fade-in">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onEditTheme(theme);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Rinomina / Colore</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDeleteTheme(theme);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Elimina tema</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tasks List */}
      {tasks.length > 0 ? (
        <div className="space-y-2.5">
          {tasks.map((task, idx) => (
            <TaskCard
              key={task.id}
              task={task}
              themes={allThemes}
              showThemeBadge={false}
              canMoveUp={idx > 0}
              canMoveDown={idx < tasks.length - 1}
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
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white/50 px-5 py-8 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
          <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-zinc-300">
            Nessuna attività visualizzata in {theme.name}
          </p>
          <p className="mt-1 text-xs text-slate-400 dark:text-zinc-500">
            Usa la barra in alto per catturare subito una nuova attività in questo tema.
          </p>
        </div>
      )}
    </section>
  );
}
