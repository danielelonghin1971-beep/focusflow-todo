import { CheckSquare, Layers, Moon, Sun } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { QuickAddBar } from './components/QuickAddBar';
import { Sidebar } from './components/Sidebar';
import { ThemeGroup } from './components/ThemeGroup';
import { ThemeModal } from './components/ThemeModal';
import { TodayFocusView } from './components/TodayFocusView';
import { INBOX_THEME, INBOX_THEME_ID } from './constants/themes';
import { useTodoStore } from './hooks/useTodoStore';

const DARK_MODE_KEY = 'focusflow_dark_mode';

function getInitialDarkMode() {
  try {
    const saved = localStorage.getItem(DARK_MODE_KEY);
    if (saved !== null) return saved === 'true';
    return (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches
    );
  } catch {
    return false;
  }
}

export function App() {
  const {
    themes,
    tasks,
    addTask,
    toggleTaskCompleted,
    toggleTaskFocus,
    updateTaskTitle,
    updateTaskEffort,
    moveTaskTheme,
    deleteTask,
    reorderTask,
    moveTaskOrder,
    resetTodayFocus,
    clearCompletedTasks,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    addTheme,
    updateTheme,
    deleteTheme,
  } = useTodoStore();

  const [activeView, setActiveView] = useState('today'); // 'today' | 'all' | 'inbox' | themeId
  const [effortFilter, setEffortFilter] = useState('all'); // 'all' | '2min' | '15min' | 'deep'
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'completed'
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  // Drag & Drop state
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverTaskId, setDragOverTaskId] = useState(null);

  // Theme modal state
  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'create',
    theme: null,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(DARK_MODE_KEY, String(darkMode));
    } catch {
      // Ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    const clearDrag = () => {
      setDraggedTaskId(null);
      setDragOverTaskId(null);
    };
    window.addEventListener('dragend', clearDrag);
    return () => window.removeEventListener('dragend', clearDrag);
  }, []);

  const hasActiveFilters =
    effortFilter !== 'all' ||
    statusFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const filterTask = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return (task) => {
      if (effortFilter !== 'all' && task.effort !== effortFilter) return false;
      if (statusFilter === 'pending' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;
      if (query) {
        const titleMatch = task.title.toLowerCase().includes(query);
        const subMatch = task.subtasks.some((s) =>
          s.title.toLowerCase().includes(query)
        );
        if (!titleMatch && !subMatch) return false;
      }
      return true;
    };
  }, [effortFilter, statusFilter, searchQuery]);

  const allFocusTasks = useMemo(
    () => tasks.filter((t) => t.isTodayFocus),
    [tasks]
  );

  const filteredFocusTasks = useMemo(
    () => allFocusTasks.filter(filterTask),
    [allFocusTasks, filterTask]
  );

  const completedCountInScope = useMemo(() => {
    if (activeView === 'today') {
      return allFocusTasks.filter((t) => t.completed).length;
    }
    if (activeView === 'all') {
      return tasks.filter((t) => t.completed).length;
    }
    return tasks.filter((t) => t.themeId === activeView && t.completed).length;
  }, [activeView, allFocusTasks, tasks]);

  // Drag handlers
  const handleDragStartTask = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOverTask = (e, targetId) => {
    e.preventDefault();
    if (draggedTaskId && draggedTaskId !== targetId) {
      setDragOverTaskId(targetId);
    }
  };

  const handleDropOnTask = (e, targetId) => {
    e.preventDefault();
    const sourceId = draggedTaskId || e.dataTransfer.getData('text/plain');
    if (sourceId && targetId && sourceId !== targetId) {
      reorderTask(sourceId, targetId);
    }
    setDraggedTaskId(null);
    setDragOverTaskId(null);
  };

  // Theme Modal handlers
  const openCreateTheme = () =>
    setModalState({ isOpen: true, mode: 'create', theme: null });

  const openEditTheme = (theme) =>
    setModalState({ isOpen: true, mode: 'edit', theme });

  const openDeleteTheme = (theme) =>
    setModalState({ isOpen: true, mode: 'delete', theme });

  const handleSaveTheme = ({ name, color, icon }) => {
    if (modalState.mode === 'edit' && modalState.theme) {
      updateTheme(modalState.theme.id, { name, color, icon });
    } else {
      const created = addTheme({ name, color, icon });
      if (created) setActiveView(created.id);
    }
  };

  const handleDeleteThemeConfirm = (themeId) => {
    deleteTheme(themeId);
    if (activeView === themeId) {
      setActiveView(INBOX_THEME_ID);
    }
  };

  const [formattedDate] = useState(() => {
    try {
      const str = new Intl.DateTimeFormat('it-IT', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(new Date());
      return str.charAt(0).toUpperCase() + str.slice(1);
    } catch {
      return '';
    }
  });

  const currentSingleTheme = useMemo(() => {
    if (activeView === INBOX_THEME_ID) return INBOX_THEME;
    return themes.find((t) => t.id === activeView) || null;
  }, [activeView, themes]);

  // Groups for "Tutti i temi" view
  const allThemeSections = useMemo(() => {
    const sections = [];
    const inboxAll = tasks.filter((t) => t.themeId === INBOX_THEME_ID);
    if (inboxAll.length > 0) {
      sections.push({
        theme: INBOX_THEME,
        allTasks: inboxAll,
        filteredTasks: inboxAll.filter(filterTask),
      });
    }
    for (const theme of themes) {
      const themeTasks = tasks.filter((t) => t.themeId === theme.id);
      const filtered = themeTasks.filter(filterTask);
      if (!hasActiveFilters || filtered.length > 0) {
        sections.push({
          theme,
          allTasks: themeTasks,
          filteredTasks: filtered,
        });
      }
    }
    return sections;
  }, [themes, tasks, filterTask, hasActiveFilters]);

  const sharedTaskHandlers = {
    onToggleCompleted: toggleTaskCompleted,
    onToggleFocus: toggleTaskFocus,
    onUpdateTitle: updateTaskTitle,
    onUpdateEffort: updateTaskEffort,
    onMoveTheme: moveTaskTheme,
    onDelete: deleteTask,
    onMoveOrder: moveTaskOrder,
    onDragStartTask: handleDragStartTask,
    onDragOverTask: handleDragOverTask,
    onDropOnTask: handleDropOnTask,
    draggedTaskId,
    dragOverTaskId,
    onAddSubtask: addSubtask,
    onToggleSubtask: toggleSubtask,
    onDeleteSubtask: deleteSubtask,
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Desktop Sidebar & Mobile Tabs */}
      <Sidebar
        themes={themes}
        tasks={tasks}
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenCreateTheme={openCreateTheme}
        onOpenEditTheme={openEditTheme}
        onOpenDeleteTheme={openDeleteTheme}
      />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Minimal Header */}
        <header className="flex items-center justify-between border-b border-slate-200/70 bg-white/80 px-4 py-2.5 dark:border-zinc-800/70 dark:bg-zinc-950/80 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex md:hidden h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white dark:bg-indigo-500">
              <CheckSquare className="h-3.5 w-3.5" />
            </div>
            <span className="md:hidden text-sm font-bold tracking-tight text-slate-900 dark:text-zinc-100">
              FocusFlow
            </span>
            <span className="hidden md:inline text-xs font-medium text-slate-500 dark:text-zinc-400">
              {formattedDate}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="md:hidden text-[11px] font-medium text-slate-400 dark:text-zinc-500">
              {formattedDate}
            </span>
            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              aria-label={darkMode ? 'Attiva Light Mode' : 'Attiva Dark Mode'}
              title={darkMode ? 'Passa a Light Mode' : 'Passa a Dark Mode'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            >
              {darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-500" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Sticky Quick Capture Bar */}
        <QuickAddBar
          themes={themes}
          activeView={activeView}
          onAddTask={addTask}
          onCreateThemeQuick={addTheme}
        />

        {/* Workspace Content */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <FilterBar
              effortFilter={effortFilter}
              onEffortFilterChange={setEffortFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
              completedCountInScope={completedCountInScope}
              onClearCompleted={() => clearCompletedTasks(activeView)}
            />

            {activeView === 'today' ? (
              <TodayFocusView
                allFocusTasks={allFocusTasks}
                filteredFocusTasks={filteredFocusTasks}
                themes={themes}
                hasActiveFilters={hasActiveFilters}
                onResetTodayFocus={resetTodayFocus}
                {...sharedTaskHandlers}
              />
            ) : activeView === 'all' ? (
              <div className="space-y-8">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
                        Tutti i temi
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-zinc-400">
                        Panoramica completa organizzata per tema
                      </p>
                    </div>
                  </div>
                </div>

                {allThemeSections.length > 0 ? (
                  allThemeSections.map((section) => (
                    <ThemeGroup
                      key={section.theme.id}
                      theme={section.theme}
                      tasks={section.filteredTasks}
                      totalInTheme={section.allTasks.length}
                      completedInTheme={
                        section.allTasks.filter((t) => t.completed).length
                      }
                      allThemes={themes}
                      onEditTheme={openEditTheme}
                      onDeleteTheme={openDeleteTheme}
                      {...sharedTaskHandlers}
                    />
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-white/50 px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
                    <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200">
                      Nessuna attività trovata
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                      Prova a modificare i filtri o aggiungi una nuova attività dalla barra in alto.
                    </p>
                  </div>
                )}
              </div>
            ) : currentSingleTheme ? (
              <ThemeGroup
                theme={currentSingleTheme}
                tasks={tasks
                  .filter((t) => t.themeId === currentSingleTheme.id)
                  .filter(filterTask)}
                totalInTheme={
                  tasks.filter((t) => t.themeId === currentSingleTheme.id).length
                }
                completedInTheme={
                  tasks.filter(
                    (t) => t.themeId === currentSingleTheme.id && t.completed
                  ).length
                }
                allThemes={themes}
                isSingleThemeView={true}
                onEditTheme={openEditTheme}
                onDeleteTheme={openDeleteTheme}
                {...sharedTaskHandlers}
              />
            ) : null}
          </div>
        </main>
      </div>

      {/* Create / Edit / Delete Theme Modal */}
      {modalState.isOpen && (
        <ThemeModal
          key={`${modalState.mode}-${modalState.theme?.id || 'new'}`}
          isOpen={modalState.isOpen}
          mode={modalState.mode}
          theme={modalState.theme}
          taskCount={
            modalState.theme
              ? tasks.filter((t) => t.themeId === modalState.theme.id).length
              : 0
          }
          onClose={() =>
            setModalState({ isOpen: false, mode: 'create', theme: null })
          }
          onSave={handleSaveTheme}
          onDeleteConfirm={handleDeleteThemeConfirm}
        />
      )}
    </div>
  );
}

export default App;
