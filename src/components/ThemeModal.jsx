import { Check, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  getColorConfig,
  THEME_COLORS,
  THEME_ICON_OPTIONS,
} from '../constants/themes';

export function ThemeModal({
  isOpen,
  mode = 'create', // 'create' | 'edit' | 'delete'
  theme = null,
  taskCount = 0,
  onClose,
  onSave,
  onDeleteConfirm,
}) {
  const [name, setName] = useState(theme?.name || '');
  const [color, setColor] = useState(theme?.color || THEME_COLORS[0].id);
  const [icon, setIcon] = useState(theme?.icon || 'folder');

  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen || mode === 'delete') return;
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [isOpen, mode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave({ name: trimmed, color, icon });
    onClose();
  };

  if (mode === 'delete' && theme) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs dark:bg-black/60 animate-fade-in"
        onClick={onClose}
      >
        <div
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
              Eliminare il tema &ldquo;{theme.name}&rdquo;?
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-zinc-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-zinc-400">
            {taskCount > 0 ? (
              <>
                Le <strong>{taskCount}</strong> attività presenti in questo tema non
                verranno perse: saranno spostate automaticamente in{' '}
                <strong>Generale / Inbox</strong>.
              </>
            ) : (
              'Questo tema non contiene attività e verrà rimosso definitivamente.'
            )}
          </p>
          <div className="mt-6 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Annulla
            </button>
            <button
              type="button"
              onClick={() => {
                onDeleteConfirm(theme.id);
                onClose();
              }}
              className="rounded-xl bg-rose-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-400"
            >
              Elimina tema
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs dark:bg-black/60 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
            {mode === 'edit' ? 'Modifica tema' : 'Nuovo tema'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi modale"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          {/* Theme Name */}
          <div>
            <label
              htmlFor="theme-name-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
            >
              Nome tema
            </label>
            <input
              id="theme-name-input"
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Es. Studio, Casa, Progetto X..."
              maxLength={36}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder-zinc-500"
            />
          </div>

          {/* 8-Color Palette */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Colore (8 tonalità)
            </span>
            <div className="mt-2 grid grid-cols-8 gap-2">
              {THEME_COLORS.map((c) => {
                const selected = color === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setColor(c.id)}
                    title={c.label}
                    aria-label={c.label}
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${c.dot} transition-transform ${
                      selected
                        ? 'scale-110 ring-2 ring-offset-2 ring-slate-900 dark:ring-white dark:ring-offset-zinc-900'
                        : 'opacity-80 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    {selected && <Check className="h-4 w-4 text-white stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Icon Picker */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Icona
            </span>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {THEME_ICON_OPTIONS.map((item) => {
                const IconComp = item.Icon;
                const selected = icon === item.id;
                const c = getColorConfig(color);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIcon(item.id)}
                    title={item.label}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl border py-2 text-[10px] font-medium transition-all ${
                      selected
                        ? `${c.bgSoft} ${c.text} ${c.border} ring-1 ${c.ring}`
                        : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <IconComp className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Annulla
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-40 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              {mode === 'edit' ? 'Salva modifiche' : 'Crea tema'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
