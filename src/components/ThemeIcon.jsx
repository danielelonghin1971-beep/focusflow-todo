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

const ICON_MAP = {
  inbox: Inbox,
  folder: Folder,
  briefcase: Briefcase,
  user: User,
  lightbulb: Lightbulb,
  code: Code2,
  book: BookOpen,
  heart: Heart,
  rocket: Rocket,
  home: Home,
  sparkles: Sparkles,
};

export function ThemeIcon({ iconId, className = 'h-4 w-4' }) {
  const Icon = ICON_MAP[iconId] || Folder;
  return <Icon className={className} />;
}
