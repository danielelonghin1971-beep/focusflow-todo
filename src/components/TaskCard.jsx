import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FolderInput,
  GripVertical,
  ListChecks,
  Star,
  Trash2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EFFORT_OPTIONS, getEffortConfig } from '../constants/effort';
import { getColorConfig, INBOX_THEME } from '../constants/themes';
import { SubtaskList } from './SubtaskList';

export function TaskCard({
  task,
  themes,
  showThemeBadge = true,
  canMoveUp = false,
  canMoveDown = false,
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
  isDragging = false,
  isDragOver = false,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [isSubtasksOpen, setIsSubtasksOpen] = useState(false);
  const [showEffortMenu, setShowEffortMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const editInputRef = useRef(null);
  const effortMenuRef = useRef(null);
  const themeMenuRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
      editInputRef.current?.select();
    }
  }, [isEditing]);

  useEffect(() => {
    if (!showEffortMenu && !showThemeMenu) return;
    const handleOutside = (e) => {
      if (
        showEffortMenu &&
        effortMenuRef.current &&
        !effortMenuRef.current.contains(e.target)
      ) {
        setShowEffortMenu(false);
      }
      if (
        showThemeMenu &&
        themeMenuRef.current &&
        !themeMenuRef.current.contains(e.target)
      ) {
        setShowThemeMenu(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [showEffortMenu, showThemeMenu]);

  const commitEdit = () => {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== task.title) {
      onUpdateTitle(task.id, trimmed);
    } else {
      setDraftTitle(task.title);
    }
    setIsEditing(false);
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitEdit();
    } else if (e.key === 'Escape') {
      setDraftTitle(task.title);
      setIsEditing(false);
    }
  };

  const currentTheme =
    themes.find((t) => t.id === task.themeId) || INBOX_THEME;
  const themeColors = getColorConfig(currentTheme.color);
  const effortConfig = getEffortConfig(task.effort);

  const subtaskCount = task.subtasks.length;
  const subtaskDoneCount = task.subtasks.filter((s) => s.completed).length;
  const subtaskPercent =
    subtaskCount > 0 ? Math.round((subtaskDoneCount / subtaskCount) * 100) : 0;
  const allSubtasksDone = subtaskCount > 0 && subtaskDoneCount === subtaskCount;

  return (
    <div
      draggable={!isEditing}
      onDragStart={(e) => onDragStartTask(e, task.id)}
      onDragOver={(e) => onDragOverTask(e, task.id)}
      onDrop={(e) => onDropOnTask(e, task.id)}
      className={`group relative rounded-xl border bg-white p-3.5 sm:px-4 sm:py-3.5 transition-all dark:bg-zinc-900/90 ${
        isDragging ? 'opacity-45 scale-[0.99]' : 'opacity-100'
      } ${
        isDragOver
          ? 'border-indigo-400 ring-2 ring-indigo-500/20 dark:border-indigo-500'
          : allSubtasksDone && !task.completed
          ? 'border-emerald-300/90 shadow-sm shadow-emerald-500/5 dark:border-emerald-700/70'
          : task.completed
          ? 'border-slate-200/70 bg-slate-50/70 dark:border-zinc-800/70 dark:bg-zinc-900/50'
          : 'border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-sm dark:border-zinc-800 dark:hover:border-zinc-700'
      }`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        {/* Drag handle */}
        <div
          title="Trascina per riordinare"
          className="mt-1 hidden sm:flex cursor-grab active:cursor-grabbing text-slate-300 opacity-0 group-hover:opacity-100 hover:text-slate-500 dark:text-zinc-600 dark:hover:text-zinc-400 transition-opacity"
        >
          <GripVertical className="h-4 w-4" />
        </div>

        {/* Animated Checkbox */}
        <button
          type="button"
          onClick={() => onToggleCompleted(task.id)}
          aria-label={
            task.completed
              ? `Segna "${task.title}" come da fare`
              : `Segna "${task.title}" come completato`
          }
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
            task.completed
              ? 'border-indigo-600 bg-indigo-600 text-white animate-check-pop dark:border-indigo-500 dark:bg-indigo-500'
              : allSubtasksDone
              ? 'border-emerald-500 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-950/50'
              : 'border-slate-300 bg-white hover:border-indigo-500 dark:border-zinc-600 dark:bg-zinc-900 dark:hover:border-indigo-400'
          }`}
        >
          {task.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
        </button>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            {isEditing ? (
              <input
                ref={editInputRef}
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                onBlur={commitEdit}
                onKeyDown={handleEditKeyDown}
                className="w-full rounded-md border border-indigo-400 bg-white px-2 py-0.5 text-sm sm:text-[15px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-indigo-500 dark:bg-zinc-950 dark:text-zinc-100"
              />
            ) : (
              <div
                onClick={() => {
                  setDraftTitle(task.title);
                  setIsEditing(true);
                }}
                title="Clicca per modificare il titolo"
                className={`cursor-text text-sm sm:text-[15px] font-medium leading-snug break-words transition-colors ${
                  task.completed
                    ? 'text-slate-400 line-through dark:text-zinc-500'
                    : 'text-slate-800 dark:text-zinc-100'
                }`}
              >
                {task.title}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
              {/* Focus Star */}
              <button
                type="button"
                onClick={() => onToggleFocus(task.id)}
                title={
                  task.isTodayFocus
                    ? 'Rimuovi da Focus di Oggi'
                    : 'Aggiungi a Focus di Oggi'
                }
                aria-label={
                  task.isTodayFocus
                    ? 'Rimuovi da Focus di Oggi'
                    : 'Aggiungi a Focus di Oggi'
                }
                className={`rounded-lg p-1.5 transition-all ${
                  task.isTodayFocus
                    ? 'text-amber-500 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-400 dark:hover:bg-amber-900/50'
                    : 'text-slate-400 opacity-75 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:bg-slate-100 hover:text-amber-500 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-amber-400'
                }`}
              >
                <Star
                  className={`h-4 w-4 ${
                    task.isTodayFocus ? 'fill-amber-400 text-amber-500 dark:fill-amber-400' : ''
                  }`}
                />
              </button>

              {/* Up / Down order buttons */}
              <div className="flex items-center sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                <button
                  type="button"
                  disabled={!canMoveUp}
                  onClick={() => onMoveOrder(task.id, 'up')}
                  title="Sposta su"
                  aria-label="Sposta su"
                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-25 disabled:pointer-events-none dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={!canMoveDown}
                  onClick={() => onMoveOrder(task.id, 'down')}
                  title="Sposta giù"
                  aria-label="Sposta giù"
                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-25 disabled:pointer-events-none dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Delete */}
              <button
                type="button"
                onClick={() => onDelete(task.id)}
                title="Elimina attività"
                aria-label={`Elimina "${task.title}"`}
                className="rounded-lg p-1.5 text-slate-400 opacity-75 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:bg-rose-50 hover:text-rose-600 dark:text-zinc-500 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 transition-all"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Subtask progress bar (always visible when task has subtasks) */}
          {subtaskCount > 0 && (
            <div className="mt-2 flex items-center gap-2.5">
              <div className="h-1.5 flex-1 max-w-[200px] overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    allSubtasksDone
                      ? 'bg-emerald-500'
                      : 'bg-indigo-500 dark:bg-indigo-400'
                  }`}
                  style={{ width: `${subtaskPercent}%` }}
                />
              </div>
              <span
                className={`flex items-center gap-1 text-[11px] font-medium ${
                  allSubtasksDone
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-zinc-400'
                }`}
              >
                {allSubtasksDone && <CheckCircle2 className="h-3 w-3" />}
                {subtaskDoneCount}/{subtaskCount} micro-step
              </span>
            </div>
          )}

          {/* Bottom badges / metadata row */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {/* Theme badge + quick theme move popover */}
            <div className="relative" ref={themeMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setShowThemeMenu((v) => !v);
                  setShowEffortMenu(false);
                }}
                title="Sposta in un altro tema"
                className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  showThemeBadge
                    ? `${themeColors.bgSoft} ${themeColors.text} ${themeColors.border}`
                    : 'border-slate-200/80 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-zinc-700/80 dark:bg-zinc-800/60 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${themeColors.dot}`} />
                <span>{showThemeBadge ? currentTheme.name : 'Sposta tema'}</span>
                {!showThemeBadge && <FolderInput className="h-3 w-3 opacity-70" />}
              </button>

              {showThemeMenu && (
                <div className="absolute left-0 top-full z-30 mt-1 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 animate-fade-in">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                    Sposta in tema
                  </div>
                  {[INBOX_THEME, ...themes].map((th) => {
                    const c = getColorConfig(th.color);
                    const active = th.id === currentTheme.id;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => {
                          onMoveTheme(task.id, th.id);
                          setShowThemeMenu(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs transition-colors ${
                          active
                            ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span className={`h-2 w-2 rounded-full shrink-0 ${c.dot}`} />
                          <span className="truncate">{th.name}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Effort badge + 1-click selector */}
            <div className="relative" ref={effortMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setShowEffortMenu((v) => !v);
                  setShowThemeMenu(false);
                }}
                title="Imposta o modifica sforzo"
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  effortConfig
                    ? effortConfig.badgeClass
                    : 'border-dashed border-slate-300 text-slate-400 hover:border-slate-400 hover:text-slate-600 dark:border-zinc-700 dark:text-zinc-500 dark:hover:border-zinc-500 dark:hover:text-zinc-300'
                }`}
              >
                {effortConfig ? (
                  <>
                    <span>{effortConfig.emoji}</span>
                    <span>{effortConfig.label}</span>
                  </>
                ) : (
                  <span>+ Sforzo</span>
                )}
              </button>

              {showEffortMenu && (
                <div className="absolute left-0 top-full z-30 mt-1 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 animate-fade-in">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                    Tag di sforzo
                  </div>
                  {EFFORT_OPTIONS.map((opt) => {
                    const active = task.effort === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          onUpdateEffort(task.id, active ? null : opt.id);
                          setShowEffortMenu(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs transition-colors ${
                          active
                            ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span>{opt.emoji}</span>
                          <span>{opt.label}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                  {task.effort && (
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateEffort(task.id, null);
                        setShowEffortMenu(false);
                      }}
                      className="mt-1 flex w-full items-center rounded-lg border-t border-slate-100 px-2 pt-1.5 pb-1 text-xs text-slate-500 hover:text-rose-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-rose-400"
                    >
                      Rimuovi tag
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Expand Micro-Steps button */}
            <button
              type="button"
              onClick={() => setIsSubtasksOpen((v) => !v)}
              aria-expanded={isSubtasksOpen}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                isSubtasksOpen
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-200/80 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              <ListChecks className="h-3 w-3" />
              <span>
                {subtaskCount > 0
                  ? `Micro-step (${subtaskDoneCount}/${subtaskCount})`
                  : 'Micro-step'}
              </span>
              {isSubtasksOpen ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </button>
          </div>

          {/* Expandable SubtaskList */}
          {isSubtasksOpen && (
            <SubtaskList
              taskId={task.id}
              subtasks={task.subtasks}
              taskCompleted={task.completed}
              onAddSubtask={onAddSubtask}
              onToggleSubtask={onToggleSubtask}
              onDeleteSubtask={onDeleteSubtask}
              onCompleteParentTask={onToggleCompleted}
            />
          )}
        </div>
      </div>
    </div>
  );
}
