import {
  BookOpen,
  Briefcase,
  Code2,
  Folder,
  Heart,
  Home,
  Inbox,
  Lightbulb,
  Rocket,
  Sparkles,
  User,
} from 'lucide-react';

export const INBOX_THEME_ID = 'inbox';

export const INBOX_THEME = {
  id: INBOX_THEME_ID,
  name: 'Generale / Inbox',
  color: 'slate',
  icon: 'inbox',
  isSystem: true,
};

export const THEME_COLORS = [
  {
    id: 'indigo',
    label: 'Indaco',
    dot: 'bg-indigo-500',
    bgSoft: 'bg-indigo-50 dark:bg-indigo-950/50',
    text: 'text-indigo-700 dark:text-indigo-300',
    border: 'border-indigo-200 dark:border-indigo-800/70',
    ring: 'ring-indigo-500',
    accentBar: 'bg-indigo-500',
  },
  {
    id: 'emerald',
    label: 'Smeraldo',
    dot: 'bg-emerald-500',
    bgSoft: 'bg-emerald-50 dark:bg-emerald-950/50',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-800/70',
    ring: 'ring-emerald-500',
    accentBar: 'bg-emerald-500',
  },
  {
    id: 'amber',
    label: 'Ambra',
    dot: 'bg-amber-500',
    bgSoft: 'bg-amber-50 dark:bg-amber-950/50',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-800/70',
    ring: 'ring-amber-500',
    accentBar: 'bg-amber-500',
  },
  {
    id: 'rose',
    label: 'Rosa',
    dot: 'bg-rose-500',
    bgSoft: 'bg-rose-50 dark:bg-rose-950/50',
    text: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-200 dark:border-rose-800/70',
    ring: 'ring-rose-500',
    accentBar: 'bg-rose-500',
  },
  {
    id: 'sky',
    label: 'Cielo',
    dot: 'bg-sky-500',
    bgSoft: 'bg-sky-50 dark:bg-sky-950/50',
    text: 'text-sky-700 dark:text-sky-300',
    border: 'border-sky-200 dark:border-sky-800/70',
    ring: 'ring-sky-500',
    accentBar: 'bg-sky-500',
  },
  {
    id: 'violet',
    label: 'Viola',
    dot: 'bg-violet-500',
    bgSoft: 'bg-violet-50 dark:bg-violet-950/50',
    text: 'text-violet-700 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-800/70',
    ring: 'ring-violet-500',
    accentBar: 'bg-violet-500',
  },
  {
    id: 'orange',
    label: 'Arancio',
    dot: 'bg-orange-500',
    bgSoft: 'bg-orange-50 dark:bg-orange-950/50',
    text: 'text-orange-700 dark:text-orange-300',
    border: 'border-orange-200 dark:border-orange-800/70',
    ring: 'ring-orange-500',
    accentBar: 'bg-orange-500',
  },
  {
    id: 'teal',
    label: 'Ottanio',
    dot: 'bg-teal-500',
    bgSoft: 'bg-teal-50 dark:bg-teal-950/50',
    text: 'text-teal-700 dark:text-teal-300',
    border: 'border-teal-200 dark:border-teal-800/70',
    ring: 'ring-teal-500',
    accentBar: 'bg-teal-500',
  },
];

const SLATE_COLOR = {
  id: 'slate',
  label: 'Grigio',
  dot: 'bg-slate-400 dark:bg-zinc-500',
  bgSoft: 'bg-slate-100 dark:bg-zinc-800/70',
  text: 'text-slate-600 dark:text-zinc-300',
  border: 'border-slate-200 dark:border-zinc-700',
  ring: 'ring-slate-400',
  accentBar: 'bg-slate-400',
};

export function getColorConfig(colorId) {
  if (colorId === 'slate') return SLATE_COLOR;
  return THEME_COLORS.find((c) => c.id === colorId) || THEME_COLORS[0];
}

export const THEME_ICON_OPTIONS = [
  { id: 'folder', label: 'Cartella', Icon: Folder },
  { id: 'briefcase', label: 'Lavoro', Icon: Briefcase },
  { id: 'user', label: 'Personale', Icon: User },
  { id: 'lightbulb', label: 'Idee', Icon: Lightbulb },
  { id: 'code', label: 'Codice', Icon: Code2 },
  { id: 'book', label: 'Studio', Icon: BookOpen },
  { id: 'heart', label: 'Salute', Icon: Heart },
  { id: 'rocket', label: 'Progetti', Icon: Rocket },
  { id: 'home', label: 'Casa', Icon: Home },
  { id: 'sparkles', label: 'Altro', Icon: Sparkles },
];

export function getThemeIcon(iconId) {
  if (iconId === 'inbox') return Inbox;
  const found = THEME_ICON_OPTIONS.find((item) => item.id === iconId);
  return found ? found.Icon : Folder;
}
