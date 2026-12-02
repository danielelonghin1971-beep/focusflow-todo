export const INITIAL_THEMES = [
  {
    id: 'theme-lavoro',
    name: 'Lavoro',
    color: 'indigo',
    icon: 'briefcase',
  },
  {
    id: 'theme-personale',
    name: 'Personale',
    color: 'emerald',
    icon: 'user',
  },
  {
    id: 'theme-idee',
    name: 'Idee',
    color: 'amber',
    icon: 'lightbulb',
  },
];

const now = Date.now();

export const INITIAL_TASKS = [
  {
    id: 'task-demo-1',
    title: 'Preparare presentazione trimestrale Q4',
    themeId: 'theme-lavoro',
    completed: false,
    isTodayFocus: true,
    effort: 'deep',
    subtasks: [
      {
        id: 'sub-demo-1',
        title: 'Raccogliere metriche chiave e KPI del trimestre',
        completed: true,
      },
      {
        id: 'sub-demo-2',
        title: 'Strutturare slide con obiettivi e roadmap',
        completed: false,
      },
      {
        id: 'sub-demo-3',
        title: 'Rivedere note speaker prima del meeting',
        completed: false,
      },
    ],
    order: 0,
    createdAt: now - 50000,
  },
  {
    id: 'task-demo-2',
    title: 'Rispondere alla mail di conferma fornitore',
    themeId: 'theme-lavoro',
    completed: false,
    isTodayFocus: true,
    effort: '2min',
    subtasks: [],
    order: 1,
    createdAt: now - 40000,
  },
  {
    id: 'task-demo-3',
    title: 'Prenotare visita dentistica di controllo',
    themeId: 'theme-personale',
    completed: false,
    isTodayFocus: false,
    effort: '2min',
    subtasks: [],
    order: 2,
    createdAt: now - 30000,
  },
  {
    id: 'task-demo-4',
    title: 'Organizzare lista spesa settimanale',
    themeId: 'theme-personale',
    completed: false,
    isTodayFocus: false,
    effort: '15min',
    subtasks: [],
    order: 3,
    createdAt: now - 20000,
  },
  {
    id: 'task-demo-5',
    title: 'Abbozzare concept app per lettura veloce',
    themeId: 'theme-idee',
    completed: false,
    isTodayFocus: false,
    effort: 'deep',
    subtasks: [],
    order: 4,
    createdAt: now - 10000,
  },
];
