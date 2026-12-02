import { useCallback, useEffect, useState } from 'react';
import { INBOX_THEME_ID } from '../constants/themes';
import { INITIAL_TASKS, INITIAL_THEMES } from '../data/seedData';
import { generateId } from '../utils/id';

const STORAGE_KEYS = {
  THEMES: 'focusflow_themes',
  TASKS: 'focusflow_tasks',
  INITIALIZED: 'focusflow_initialized',
};

function loadInitialState() {
  try {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    const rawThemes = localStorage.getItem(STORAGE_KEYS.THEMES);
    const rawTasks = localStorage.getItem(STORAGE_KEYS.TASKS);

    if (initialized === 'true' && rawThemes && rawTasks) {
      const parsedThemes = JSON.parse(rawThemes);
      const parsedTasks = JSON.parse(rawTasks);
      if (Array.isArray(parsedThemes) && Array.isArray(parsedTasks)) {
        return { themes: parsedThemes, tasks: parsedTasks };
      }
    }
  } catch (err) {
    console.error('Errore nel caricamento dati da localStorage:', err);
  }

  // First boot: prepopulate localStorage with 3 themes & 5 demo tasks
  try {
    localStorage.setItem(STORAGE_KEYS.THEMES, JSON.stringify(INITIAL_THEMES));
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(INITIAL_TASKS));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  } catch (err) {
    console.error('Errore nel salvataggio iniziale in localStorage:', err);
  }

  return { themes: INITIAL_THEMES, tasks: INITIAL_TASKS };
}

export function useTodoStore() {
  const [initial] = useState(() => loadInitialState());
  const [themes, setThemes] = useState(initial.themes);
  const [tasks, setTasks] = useState(initial.tasks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEMES, JSON.stringify(themes));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    } catch (err) {
      console.error('Errore salvataggio temi:', err);
    }
  }, [themes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    } catch (err) {
      console.error('Errore salvataggio task:', err);
    }
  }, [tasks]);

  const addTask = useCallback(
    ({ title, themeId = INBOX_THEME_ID, isTodayFocus = false, effort = null }) => {
      const trimmed = title.trim();
      if (!trimmed) return null;

      let created = null;
      setTasks((prev) => {
        const minOrder = prev.reduce(
          (min, t) => (typeof t.order === 'number' && t.order < min ? t.order : min),
          0
        );
        created = {
          id: generateId('task'),
          title: trimmed,
          themeId: themeId || INBOX_THEME_ID,
          completed: false,
          isTodayFocus: Boolean(isTodayFocus),
          effort: effort || null,
          subtasks: [],
          order: minOrder - 1,
          createdAt: Date.now(),
        };
        return [created, ...prev];
      });
      return created;
    },
    []
  );

  const toggleTaskCompleted = useCallback((taskId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const toggleTaskFocus = useCallback((taskId) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, isTodayFocus: !t.isTodayFocus } : t
      )
    );
  }, []);

  const updateTaskTitle = useCallback((taskId, newTitle) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, title: trimmed } : t))
    );
  }, []);

  const updateTaskEffort = useCallback((taskId, effort) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, effort } : t))
    );
  }, []);

  const moveTaskTheme = useCallback((taskId, themeId) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, themeId: themeId || INBOX_THEME_ID } : t
      )
    );
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const reorderTask = useCallback((sourceId, targetId) => {
    if (!sourceId || !targetId || sourceId === targetId) return;

    setTasks((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const sourceIndex = sorted.findIndex((t) => t.id === sourceId);
      const targetIndex = sorted.findIndex((t) => t.id === targetId);
      if (sourceIndex === -1 || targetIndex === -1) return prev;

      const [moved] = sorted.splice(sourceIndex, 1);
      sorted.splice(targetIndex, 0, moved);

      return sorted.map((t, index) => ({ ...t, order: index }));
    });
  }, []);

  const moveTaskOrder = useCallback((taskId, direction, visibleTaskIds) => {
    if (!Array.isArray(visibleTaskIds)) return;
    const currentIndex = visibleTaskIds.indexOf(taskId);
    if (currentIndex === -1) return;

    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= visibleTaskIds.length) return;

    const targetId = visibleTaskIds[targetIndex];
    reorderTask(taskId, targetId);
  }, [reorderTask]);

  const resetTodayFocus = useCallback(() => {
    setTasks((prev) => prev.map((t) => ({ ...t, isTodayFocus: false })));
  }, []);

  const clearCompletedTasks = useCallback((themeIdFilter = null) => {
    setTasks((prev) =>
      prev.filter((t) => {
        if (!t.completed) return true;
        if (themeIdFilter === 'today') return !t.isTodayFocus;
        if (themeIdFilter && themeIdFilter !== 'all') {
          return t.themeId !== themeIdFilter;
        }
        return false;
      })
    );
  }, []);

  // Subtasks (Micro-Step)
  const addSubtask = useCallback((taskId, title) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const nextSubtasks = [
          ...t.subtasks,
          { id: generateId('sub'), title: trimmed, completed: false },
        ];
        return { ...t, subtasks: nextSubtasks };
      })
    );
  }, []);

  const toggleSubtask = useCallback((taskId, subtaskId) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          subtasks: t.subtasks.map((s) =>
            s.id === subtaskId ? { ...s, completed: !s.completed } : s
          ),
        };
      })
    );
  }, []);

  const deleteSubtask = useCallback((taskId, subtaskId) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          subtasks: t.subtasks.filter((s) => s.id !== subtaskId),
        };
      })
    );
  }, []);

  const updateSubtaskTitle = useCallback((taskId, subtaskId, title) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          subtasks: t.subtasks.map((s) =>
            s.id === subtaskId ? { ...s, title: trimmed } : s
          ),
        };
      })
    );
  }, []);

  // Themes
  const addTheme = useCallback(({ name, color = 'indigo', icon = 'folder' }) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    const newTheme = {
      id: generateId('theme'),
      name: trimmed,
      color,
      icon,
    };
    setThemes((prev) => [...prev, newTheme]);
    return newTheme;
  }, []);

  const updateTheme = useCallback((themeId, updates) => {
    setThemes((prev) =>
      prev.map((th) =>
        th.id === themeId
          ? {
              ...th,
              name: updates.name !== undefined ? updates.name.trim() || th.name : th.name,
              color: updates.color ?? th.color,
              icon: updates.icon ?? th.icon,
            }
          : th
      )
    );
  }, []);

  const deleteTheme = useCallback((themeId) => {
    setThemes((prev) => prev.filter((th) => th.id !== themeId));
    // Move residual tasks to Generale / Inbox
    setTasks((prev) =>
      prev.map((t) =>
        t.themeId === themeId ? { ...t, themeId: INBOX_THEME_ID } : t
      )
    );
  }, []);

  const sortedTasks = [...tasks].sort((a, b) => a.order - b.order);

  return {
    themes,
    tasks: sortedTasks,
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
    updateSubtaskTitle,
    addTheme,
    updateTheme,
    deleteTheme,
  };
}
