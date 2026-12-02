export const EFFORT_OPTIONS = [
  {
    id: '2min',
    label: '2 min',
    emoji: '⚡',
    shortcut: '!2m',
    description: 'Micro-azione immediata',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70 dark:hover:bg-emerald-900/60',
    pillActiveClass:
      'bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-500 dark:text-zinc-950 dark:border-emerald-500',
  },
  {
    id: '15min',
    label: '15 min',
    emoji: '⏱️',
    shortcut: '!15m',
    description: 'Task breve',
    badgeClass:
      'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70 dark:hover:bg-amber-900/60',
    pillActiveClass:
      'bg-amber-500 text-white border-amber-500 dark:bg-amber-400 dark:text-zinc-950 dark:border-amber-400',
  },
  {
    id: 'deep',
    label: 'Deep Work',
    emoji: '🧠',
    shortcut: '!deep',
    description: 'Concentrazione profonda',
    badgeClass:
      'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70 dark:hover:bg-violet-900/60',
    pillActiveClass:
      'bg-violet-600 text-white border-violet-600 dark:bg-violet-500 dark:text-white dark:border-violet-500',
  },
];

export function getEffortConfig(effortId) {
  return EFFORT_OPTIONS.find((e) => e.id === effortId) || null;
}
