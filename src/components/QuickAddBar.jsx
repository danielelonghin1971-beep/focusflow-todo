import { Hash, Plus, Sparkles, Star } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EFFORT_OPTIONS } from '../constants/effort';
import { getColorConfig, INBOX_THEME, INBOX_THEME_ID, THEME_COLORS } from '../constants/themes';
import { parseQuickAddInput, stripThemeToken } from '../utils/quickAddParser';

export function QuickAddBar({
  themes,
  activeView,
  onAddTask,
  onCreateThemeQuick,
}) {
  const [text, setText] = useState('');
  const [viewOverrides, setViewOverrides] = useState({
    view: activeView,
    themeId: null,
    focus: null,
  });
  const [manualEffort, setManualEffort] = useState(null);
  const [showThemePicker, setShowThemePicker] = useState(false);

  const manualThemeId =
    viewOverrides.view === activeView ? viewOverrides.themeId : null;
  const isTodayFocus =
    viewOverrides.view === activeView && viewOverrides.focus !== null
      ? viewOverrides.focus
      : activeView === 'today';

  const setManualThemeId = (themeId) => {
    setViewOverrides((prev) => ({
      view: activeView,
      themeId,
      focus: prev.view === activeView ? prev.focus : null,
    }));
  };

  const toggleIsTodayFocus = () => {
    setViewOverrides((prev) => ({
      view: activeView,
      themeId: prev.view === activeView ? prev.themeId : null,
      focus: !isTodayFocus,
    }));
  };

  const inputRef = useRef(null);
  const themePickerRef = useRef(null);

  // Autofocus on initial open
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Global keyboard shortcuts: N (outside inputs) or Ctrl/Cmd + K
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isCmdOrCtrlK =
        (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';

      if (isCmdOrCtrlK) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
        return;
      }

      if (
        e.key.toLowerCase() === 'n' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        const tag = document.activeElement?.tagName;
        const isEditable =
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          document.activeElement?.isContentEditable;
        if (!isEditable) {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!showThemePicker) return;
    const handleOutside = (e) => {
      if (
        themePickerRef.current &&
        !themePickerRef.current.contains(e.target)
      ) {
        setShowThemePicker(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [showThemePicker]);

  const parsed = useMemo(() => parseQuickAddInput(text, themes), [text, themes]);

  const defaultThemeId =
    activeView !== 'today' && activeView !== 'all'
      ? activeView
      : INBOX_THEME_ID;

  const effectiveThemeId =
    parsed.matchedTheme?.id || manualThemeId || defaultThemeId;

  const effectiveEffort = parsed.detectedEffort || manualEffort;

  const effectiveTheme =
    effectiveThemeId === INBOX_THEME_ID
      ? INBOX_THEME
      : themes.find((t) => t.id === effectiveThemeId) || INBOX_THEME;

  const effectiveThemeColors = getColorConfig(effectiveTheme.color);

  const handleQuickCreateTheme = () => {
    if (!parsed.unmatchedThemeRaw) return;
    const randomColor =
      THEME_COLORS[themes.length % THEME_COLORS.length].id;
    const created = onCreateThemeQuick({
      name: parsed.unmatchedThemeRaw,
      color: randomColor,
      icon: 'folder',
    });
    if (created) {
      setManualThemeId(created.id);
      setText((prev) => stripThemeToken(prev, parsed.unmatchedThemeToken));
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const titleToSave = parsed.cleanTitle || text.trim();
    if (!titleToSave) return;

    onAddTask({
      title: titleToSave,
      themeId: effectiveThemeId,
      isTodayFocus,
      effort: effectiveEffort,
    });

    setText('');
    setManualEffort(null);
    setViewOverrides({
      view: activeView,
      themeId: null,
      focus: null,
    });
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <div className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90 sm:px-6 lg:px-8">
      <form onSubmit={handleSubmit} className="mx-auto max-w-4xl">
        {/* Main Input Row */}
        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-2 shadow-xs focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/10 dark:border-zinc-800 dark:bg-zinc-900/90 dark:focus-within:border-indigo-500 dark:focus-within:bg-zinc-900 transition-all">
          <Plus className="h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-400" />
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cattura rapida: scrivi un'attività e premi Invio... (es. #Lavoro !2m)"
            aria-label="Aggiungi nuova attività"
            className="min-w-0 flex-1 bg-transparent py-1 text-sm sm:text-[15px] text-slate-900 placeholder-slate-400 focus:outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
          />

          {/* Shortcut hint when empty */}
          {!text && (
            <div className="hidden md:flex items-center gap-1 text-[11px] font-medium text-slate-400 dark:text-zinc-500 select-none">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] dark:border-zinc-700 dark:bg-zinc-800">
                N
              </kbd>
              <span>o</span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] dark:border-zinc-700 dark:bg-zinc-800">
                Ctrl+K
              </kbd>
            </div>
          )}

          {/* Quick Star toggle right in input */}
          <button
            type="button"
            onClick={toggleIsTodayFocus}
            title={
              isTodayFocus
                ? 'Rimuovi da Focus di Oggi'
                : 'Invia subito in Focus di Oggi'
            }
            className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all ${
              isTodayFocus
                ? 'bg-amber-100 text-amber-800 ring-1 ring-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:ring-amber-700/70'
                : 'text-slate-500 hover:bg-slate-200/70 hover:text-amber-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-amber-400'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                isTodayFocus ? 'fill-amber-500 text-amber-500' : ''
              }`}
            />
            <span className="hidden sm:inline">Focus</span>
          </button>

          <button
            type="submit"
            disabled={!text.trim()}
            className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-40 disabled:pointer-events-none dark:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors"
          >
            Aggiungi
          </button>
        </div>

        {/* Unmatched #Theme quick-create proposal */}
        {parsed.unmatchedThemeRaw && (
          <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/40 dark:text-indigo-200 animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>
              Il tema <strong>#{parsed.unmatchedThemeRaw}</strong> non esiste ancora.
            </span>
            <button
              type="button"
              onClick={handleQuickCreateTheme}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors"
            >
              <Plus className="h-3 w-3" />
              Crea tema &ldquo;{parsed.unmatchedThemeRaw}&rdquo; al volo
            </button>
          </div>
        )}

        {/* Compact inline selector pills */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
          {/* Theme selector pill */}
          <div className="relative" ref={themePickerRef}>
            <button
              type="button"
              onClick={() => setShowThemePicker((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${effectiveThemeColors.bgSoft} ${effectiveThemeColors.text} ${effectiveThemeColors.border}`}
            >
              <Hash className="h-3 w-3 opacity-75" />
              <span>{effectiveTheme.name}</span>
            </button>

            {showThemePicker && (
              <div className="absolute left-0 top-full z-30 mt-1.5 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 animate-fade-in">
                <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                  Assegna a tema
                </div>
                {[INBOX_THEME, ...themes].map((th) => {
                  const c = getColorConfig(th.color);
                  const active = th.id === effectiveThemeId;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => {
                        setManualThemeId(th.id);
                        setShowThemePicker(false);
                        inputRef.current?.focus();
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        active
                          ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full shrink-0 ${c.dot}`} />
                      <span className="truncate">{th.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <span className="mx-0.5 text-slate-300 dark:text-zinc-700">•</span>

          {/* Effort pills */}
          {EFFORT_OPTIONS.map((opt) => {
            const isSelected = effectiveEffort === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setManualEffort((prev) => (prev === opt.id ? null : opt.id));
                  inputRef.current?.focus();
                }}
                title={`${opt.description} (${opt.shortcut})`}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${
                  isSelected
                    ? opt.pillActiveClass
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                <span>{opt.emoji}</span>
                <span>{opt.label}</span>
                <span className="hidden lg:inline opacity-60 text-[10px]">
                  {opt.shortcut}
                </span>
              </button>
            );
          })}
        </div>
      </form>
    </div>
  );
}
