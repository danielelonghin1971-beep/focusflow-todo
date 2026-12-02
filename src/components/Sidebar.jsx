import {
  CheckSquare,
  Inbox,
  Layers,
  MoreHorizontal,
  Pencil,
  Plus,
  Target,
  Trash2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getColorConfig, INBOX_THEME_ID } from '../constants/themes';
import { ThemeIcon } from './ThemeIcon';

export function Sidebar({
  themes,
  tasks,
  activeView,
  onSelectView,
  onOpenCreateTheme,
  onOpenEditTheme,
  onOpenDeleteTheme,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuContainerRef = useRef(null);

  useEffect(() => {
    if (!openMenuId) return;
    const handleOutside = (e) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target)
      ) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openMenuId]);

  const focusTasks = tasks.filter((t) => t.isTodayFocus);
  const inboxTasks = tasks.filter((t) => t.themeId === INBOX_THEME_ID);
  const inboxCompleted = inboxTasks.filter((t) => t.completed).length;

  const totalCompleted = tasks.filter((t) => t.completed).length;

  const getThemeStats = (themeId) => {
    const themeTasks = tasks.filter((t) => t.themeId === themeId);
    const done = themeTasks.filter((t) => t.completed).length;
    return { done, total: themeTasks.length };
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 shrink-0 flex-col border-r border-slate-200/80 bg-white/70 dark:border-zinc-800/80 dark:bg-zinc-950/70">
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-200/60 dark:border-zinc-800/60">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs dark:bg-indigo-500">
            <CheckSquare className="h-4 w-4" />
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-zinc-100">
              FocusFlow
            </span>
            <p className="text-[11px] text-slate-400 dark:text-zinc-500">
              Cattura &amp; Focus
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 scrollbar-thin">
          {/* Primary views */}
          <div className="space-y-1">
            {/* Focus di Oggi - Highlighted first item */}
            <button
              type="button"
              onClick={() => onSelectView('today')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                activeView === 'today'
                  ? 'bg-amber-50 text-amber-900 ring-1 ring-amber-200/80 shadow-2xs dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-800/60'
                  : 'text-slate-700 hover:bg-amber-50/50 hover:text-amber-900 dark:text-zinc-200 dark:hover:bg-amber-950/25 dark:hover:text-amber-200'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Target
                  className={`h-4 w-4 ${
                    activeView === 'today'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-amber-500'
                  }`}
                />
                <span>Focus di Oggi</span>
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  focusTasks.length > 5
                    ? 'bg-amber-200/80 text-amber-900 dark:bg-amber-900 dark:text-amber-200'
                    : activeView === 'today'
                    ? 'bg-amber-200/70 text-amber-900 dark:bg-amber-900/70 dark:text-amber-200'
                    : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                {focusTasks.length}/5
              </span>
            </button>

            {/* Tutti i temi */}
            <button
              type="button"
              onClick={() => onSelectView('all')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                activeView === 'all'
                  ? 'bg-indigo-50 text-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 opacity-80" />
                <span>Tutti i temi</span>
              </span>
              <span className="text-xs text-slate-400 dark:text-zinc-500">
                {totalCompleted}/{tasks.length}
              </span>
            </button>

            {/* Generale / Inbox */}
            <button
              type="button"
              onClick={() => onSelectView(INBOX_THEME_ID)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                activeView === INBOX_THEME_ID
                  ? 'bg-slate-100 text-slate-900 dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Inbox className="h-4 w-4 opacity-80" />
                <span>Generale / Inbox</span>
              </span>
              <span className="text-xs text-slate-400 dark:text-zinc-500">
                {inboxCompleted}/{inboxTasks.length}
              </span>
            </button>
          </div>

          {/* Themes list */}
          <div ref={menuContainerRef}>
            <div className="mb-2 flex items-center justify-between px-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                Temi
              </span>
              <button
                type="button"
                onClick={onOpenCreateTheme}
                title="Crea nuovo tema"
                className="inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/50 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Nuovo</span>
              </button>
            </div>

            <div className="space-y-1">
              {themes.map((theme) => {
                const colors = getColorConfig(theme.color);
                const stats = getThemeStats(theme.id);
                const active = activeView === theme.id;

                return (
                  <div key={theme.id} className="group relative">
                    <button
                      type="button"
                      onClick={() => onSelectView(theme.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 pr-8 text-sm font-medium transition-all ${
                        active
                          ? `${colors.bgSoft} ${colors.text}`
                          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 ${colors.dot}`}
                        />
                        <ThemeIcon
                          iconId={theme.icon}
                          className="h-3.5 w-3.5 shrink-0 opacity-80"
                        />
                        <span className="truncate">{theme.name}</span>
                      </span>
                      <span className="text-xs opacity-70 shrink-0 ml-2">
                        {stats.done}/{stats.total}
                      </span>
                    </button>

                    {/* Context menu button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenuId((prev) =>
                          prev === theme.id ? null : theme.id
                        );
                      }}
                      aria-label={`Menu tema ${theme.name}`}
                      className={`absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-700 dark:hover:text-zinc-200 transition-opacity ${
                        openMenuId === theme.id
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                      }`}
                    >
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>

                    {openMenuId === theme.id && (
                      <div className="absolute right-0 top-full z-40 mt-1 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 animate-fade-in">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onOpenEditTheme(theme);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Rinomina / Colore</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onOpenDeleteTheme(theme);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Elimina tema</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </nav>
      </aside>

      {/* Mobile horizontal scrollable tabs */}
      <div className="flex md:hidden items-center gap-1.5 overflow-x-auto border-b border-slate-200/80 bg-white/90 px-3 py-2 scrollbar-thin dark:border-zinc-800/80 dark:bg-zinc-950/90">
        <button
          type="button"
          onClick={() => onSelectView('today')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
            activeView === 'today'
              ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:ring-amber-700'
              : 'bg-slate-100 text-slate-700 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          <Target className="h-3.5 w-3.5 text-amber-500" />
          <span>Focus ({focusTasks.length}/5)</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectView('all')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
            activeView === 'all'
              ? 'bg-indigo-600 text-white dark:bg-indigo-500'
              : 'bg-slate-100 text-slate-600 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Tutti</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectView(INBOX_THEME_ID)}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
            activeView === INBOX_THEME_ID
              ? 'bg-slate-800 text-white dark:bg-zinc-100 dark:text-zinc-950'
              : 'bg-slate-100 text-slate-600 dark:bg-zinc-900 dark:text-zinc-300'
          }`}
        >
          <Inbox className="h-3.5 w-3.5" />
          <span>Inbox ({inboxTasks.length})</span>
        </button>

        {themes.map((theme) => {
          const colors = getColorConfig(theme.color);
          const stats = getThemeStats(theme.id);
          const active = activeView === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectView(theme.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                active
                  ? `${colors.bgSoft} ${colors.text} ${colors.border}`
                  : 'border-slate-200 bg-white text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${colors.dot}`} />
              <span>{theme.name}</span>
              <span className="opacity-70 text-[10px]">
                {stats.done}/{stats.total}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenCreateTheme}
          aria-label="Crea nuovo tema"
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-dashed border-slate-300 px-2.5 py-1.5 text-xs font-medium text-indigo-600 dark:border-zinc-700 dark:text-indigo-400"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Tema</span>
        </button>
      </div>
    </>
  );
}
