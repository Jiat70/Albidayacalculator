/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  ChevronDown,
  ChevronUp,
  Delete,
  Download,
  Keyboard,
  Loader2,
  Monitor,
  Moon,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sun,
} from 'lucide-react';
import { ArabicKeyboard } from './components/ArabicKeyboard';
import { AwfaqTab } from './components/AwfaqTab';
import { BreakdownTab } from './components/BreakdownTab';
import { ElementsTab } from './components/ElementsTab';
import { ExplorerTab } from './components/ExplorerTab';
import { HistoryTab } from './components/HistoryTab';
import { PrintReport } from './components/PrintReport';
import { PWAInstallButton } from './components/PWAInstallButton';
import {
  AbjadMode,
  applyHarakat,
  CalcOptions,
  calculate,
  DirectionMode,
  formatInt,
  HamzaMode,
  hasShaddahOrMaddah,
  HistoryItem,
  PlanetOrderMode,
  SeatedHamzaMode,
  ShaddahMode,
  SuffixMode,
  TaMarbutaMode,
  VowelsMode,
} from './lib/calculator';
import { I18N, Lang } from './lib/i18n';
import { exportReportToPdf } from './lib/pdfExport';

type TabId = 'breakdown' | 'elements' | 'awfaq' | 'tables' | 'history';
type ViewMode = 'desktop' | 'mobile';

const DEFAULT_TEXT = 'بسم الله الرحمن الرحيم';
const STORAGE_LANG_KEY = 'albidayah_lang';
const STORAGE_THEME_KEY = 'albidayah_theme';
const STORAGE_VIEW_KEY = 'albidayah_view_mode';
const STORAGE_HISTORY_KEY = 'albidayah_history';

function loadInitialViewMode(): ViewMode {
  try {
    const saved = localStorage.getItem(STORAGE_VIEW_KEY);
    if (saved === 'mobile' || saved === 'desktop') return saved;
  } catch {
    // ignore storage errors
  }
  return 'desktop';
}

function loadInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'ha' || saved === 'ar' || saved === 'fr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function loadInitialTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

function loadHistory(): HistoryItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_HISTORY_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.map((item, idx) => ({
      id: typeof item.id === 'string' ? item.id : `${Date.now()}-${idx}`,
      date: String(item.date || ''),
      text: String(item.text || ''),
      abjad: Number(item.abjad || 0),
      tukhi: Number(item.tukhi || 0),
    }));
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang);
  const [theme, setTheme] = useState<'dark' | 'light'>(loadInitialTheme);
  const [viewMode, setViewMode] = useState<ViewMode>(loadInitialViewMode);
  const [activeTab, setActiveTab] = useState<TabId>('breakdown');
  const [arabicText, setArabicText] = useState<string>(DEFAULT_TEXT);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>(loadHistory);
  const [toast, setToast] = useState<string | null>(null);
  const [pdfLoading, setPdfLoading] = useState<boolean>(false);

  const [opts, setOpts] = useState<CalcOptions>({
    abjadMode: 'mashriqi',
    dirMode: 'tard',
    vowels: 'include',
    shaddah: 'ignore',
    taMarbuta: 'ha',
    hamza: 'alif',
    seatedHamza: 'carrier',
    suffix: 'ائيل',
    planetOrder: 'classical',
  });

  const userOverrodeShaddahRef = useRef(false);
  const prevHasShaddahRef = useRef(hasShaddahOrMaddah(DEFAULT_TEXT));
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputSectionRef = useRef<HTMLElement>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = I18N[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_VIEW_KEY, viewMode);
    } catch {
      // ignore
    }
  }, [viewMode]);

  const isMobile = viewMode === 'mobile';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const syncShaddah = useCallback((nextText: string) => {
    const hasShaddah = hasShaddahOrMaddah(nextText);
    const prev = prevHasShaddahRef.current;
    if (hasShaddah && !prev) {
      userOverrodeShaddahRef.current = false;
      setOpts((o) => ({ ...o, shaddah: 'same_pos' }));
    } else if (hasShaddah && !userOverrodeShaddahRef.current) {
      setOpts((o) => (o.shaddah === 'ignore' ? { ...o, shaddah: 'same_pos' } : o));
    } else if (!hasShaddah && prev) {
      if (!userOverrodeShaddahRef.current) {
        setOpts((o) => ({ ...o, shaddah: 'ignore' }));
      }
      userOverrodeShaddahRef.current = false;
    }
    prevHasShaddahRef.current = hasShaddah;
  }, []);

  const handleTextChange = (nextText: string) => {
    setArabicText(nextText);
    syncShaddah(nextText);
  };

  const handlePreset = (phrase: string) => {
    userOverrodeShaddahRef.current = false;
    setArabicText(phrase);
    syncShaddah(phrase);
    textareaRef.current?.focus();
  };

  const handleInsertAtCursor = (str: string) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? arabicText.length;
    const end = el?.selectionEnd ?? arabicText.length;
    const next = arabicText.slice(0, start) + str + arabicText.slice(end);
    handleTextChange(next);
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        const pos = start + str.length;
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(pos, pos);
      }
    });
  };

  const handleBackspace = () => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? arabicText.length;
    const end = el?.selectionEnd ?? arabicText.length;
    let next = arabicText;
    let cursor = start;
    if (start !== end) {
      next = arabicText.slice(0, start) + arabicText.slice(end);
      cursor = start;
    } else if (start > 0) {
      next = arabicText.slice(0, start - 1) + arabicText.slice(start);
      cursor = start - 1;
    }
    handleTextChange(next);
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(cursor, cursor);
      }
    });
  };

  const handlePutHarakat = () => {
    const next = applyHarakat(arabicText);
    userOverrodeShaddahRef.current = false;
    setArabicText(next);
    setOpts((o) => ({
      ...o,
      vowels: 'include',
      shaddah: hasShaddahOrMaddah(next) ? 'same_pos' : o.shaddah,
    }));
    prevHasShaddahRef.current = hasShaddahOrMaddah(next);
    setShowKeyboard(true);
    textareaRef.current?.focus();
    requestAnimationFrame(() => {
      inputSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    showToast(t.harakatApplied);
  };

  const handleToggleKeyboard = () => {
    setShowKeyboard((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => {
          textareaRef.current?.focus();
          inputSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      return next;
    });
  };

  const result = useMemo(() => calculate(arabicText, opts), [arabicText, opts]);

  const handleCopyGrid = (text: string) => {
    navigator.clipboard.writeText(text).then(() => showToast(t.gridCopied));
  };

  const handleDownloadReport = async () => {
    const el = printRef.current;
    if (!el || pdfLoading) return;
    setPdfLoading(true);
    showToast(t.pdfGenerating);
    try {
      await exportReportToPdf(el, 'albidayah-report.pdf');
      showToast(t.pdfReady);
    } catch {
      showToast(t.pdfError);
    } finally {
      setPdfLoading(false);
    }
  };

  const handleSaveHistory = () => {
    const trimmed = arabicText.trim();
    if (!trimmed) return;
    const item: HistoryItem = {
      id: `${Date.now()}`,
      date: new Date().toLocaleDateString(),
      text: trimmed,
      abjad: result.totalAbjad,
      tukhi: result.totalTukhi,
    };
    setHistory((prev) => [item, ...prev].slice(0, 30));
    showToast(t.saved);
  };

  const navItems: Array<{ id: TabId; label: string }> = [
    { id: 'breakdown', label: t.navBreakdown },
    { id: 'elements', label: t.navElements },
    { id: 'awfaq', label: t.navAwfaq },
    { id: 'tables', label: t.navTables },
    { id: 'history', label: history.length > 0 ? `${t.navHistory} (${formatInt(history.length, lang)})` : t.navHistory },
  ];

  return (
    <>
      <div
        data-view={viewMode}
        className={`screen-only min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] ${
          isMobile ? 'view-shell-mobile' : ''
        }`}
      >
        {/* Strict 3-Zone Top Bar Contract */}
        <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
          <div
            className={`mx-auto flex h-16 items-center justify-between gap-2 px-4 ${
              isMobile ? 'max-w-[430px]' : 'max-w-[1200px] sm:gap-6 sm:px-6'
            }`}
          >
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('breakdown');
              }}
              className={`font-display min-w-0 truncate font-semibold tracking-tight text-[var(--text-primary)] ${
                isMobile ? 'text-sm' : 'text-base sm:text-lg'
              }`}
            >
              {t.brandShort}
            </a>

            {/* Zone 2: 5 concise single-line nav links (Desktop mode only) */}
            {!isMobile && (
              <nav className="hidden items-center gap-6 md:flex" aria-label="Sections">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            )}

            {/* Zone 3: Install & Primary Print Action */}
            <div className="flex shrink-0 items-center gap-2">
              <PWAInstallButton t={t} compact />
              <button
                type="button"
                onClick={() => window.print()}
                className={`inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] font-semibold whitespace-nowrap shrink-0 text-white transition-colors hover:bg-[var(--accent-hover)] dark:text-[#0c111d] ${
                  isMobile ? 'px-2.5 py-2 text-xs' : 'px-3 py-2 text-xs sm:px-3.5'
                }`}
              >
                <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.btnPrint}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Mobile / Compact Tab Switcher */}
        <div
          className={`border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] ${
            isMobile ? 'block' : 'md:hidden'
          }`}
        >
          <nav className="table-scroll flex items-center gap-1 overflow-x-auto px-4 py-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === item.id
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <main
          id="top"
          className={`mx-auto px-4 py-5 ${
            isMobile ? 'max-w-[430px]' : 'max-w-[1200px] sm:px-6 sm:py-8'
          }`}
        >
          {/* Workspace Intro & Locale/View/Theme Controls */}
          <div className="mb-6 flex flex-col items-center gap-4">
            <h1
              lang="ar"
              dir="rtl"
              className={`font-arabic w-full text-center font-semibold text-[var(--text-primary)] ${
                isMobile ? 'text-2xl leading-[2]' : 'text-3xl leading-[2] sm:text-4xl'
              }`}
            >
              {t.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {/* Desktop / Mobile View Switcher */}
              <div
                role="group"
                aria-label={t.viewModeLabel}
                className="flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('desktop')}
                  aria-pressed={viewMode === 'desktop'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    viewMode === 'desktop'
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.viewDesktop}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('mobile')}
                  aria-pressed={viewMode === 'mobile'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    viewMode === 'mobile'
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.viewMobile}</span>
                </button>
              </div>

              <label htmlFor="lang-select" className="sr-only">
                {t.languageLabel}
              </label>
              <select
                id="lang-select"
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="en">English</option>
                <option value="ha">Hausa</option>
                <option value="ar">العربية</option>
                <option value="fr">Français</option>
              </select>

              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.themeLight}</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.themeDark}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Primary Input & Controls Surface */}
          <section
            ref={inputSectionRef}
            className={`scroll-mt-20 mb-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] ${
              isMobile ? 'p-3' : 'p-4 sm:p-6'
            }`}
          >
            <label htmlFor="arabic-input" className="sr-only">
              {t.inputPlaceholder}
            </label>
            <textarea
              ref={textareaRef}
              id="arabic-input"
              lang="ar"
              dir="rtl"
              inputMode={showKeyboard ? 'none' : 'text'}
              rows={showKeyboard ? 2 : isMobile ? 3 : 2}
              value={arabicText}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder={t.inputPlaceholder}
              className={`font-arabic w-full resize-y rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none ${
                showKeyboard
                  ? isMobile
                    ? 'max-h-[120px] min-h-[72px] py-2 text-2xl leading-[1.85]'
                    : 'max-h-[150px] min-h-[82px] py-2.5 text-2xl leading-[1.9] sm:text-3xl'
                  : isMobile
                    ? 'py-3 text-2xl leading-[2.1]'
                    : 'py-3.5 text-3xl leading-[2.1] sm:text-[2.15rem]'
              }`}
            />

            {/* Keep the keyboard directly beneath the text box so both stay visible together */}
            {showKeyboard && (
              <ArabicKeyboard
                t={t}
                isMobile={isMobile}
                onInsert={handleInsertAtCursor}
                onBackspace={handleBackspace}
                onClear={() => handlePreset('')}
                onClose={() => setShowKeyboard(false)}
              />
            )}

            {/* Input Utility Row */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleKeyboard}
                  aria-pressed={showKeyboard}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    showKeyboard
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.btnKeyboard}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePutHarakat}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[var(--el-mark)] transition-colors hover:border-[var(--el-mark)]"
                >
                  {t.btnPutHarakat}
                </button>
                {!showKeyboard && (
                  <>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={handleBackspace}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[var(--el-fire)] transition-colors hover:border-[var(--el-fire)]"
                    >
                      <Delete className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.btnBackspace}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePreset('')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.btnClear}</span>
                    </button>
                  </>
                )}
              </div>

              {/* Action Strip */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  disabled={pdfLoading}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] disabled:cursor-wait disabled:opacity-60"
                >
                  {pdfLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{pdfLoading ? t.pdfGenerating : t.btnPdfReport}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveHistory}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[var(--accent-text)] transition-colors hover:bg-[var(--accent)] hover:text-white dark:hover:text-[#0c111d]"
                >
                  <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.btnSaveHistory}</span>
                </button>
              </div>
            </div>

            {/* Collapsible Calculation Rules Drawer */}
            <div className="mt-3 border-t border-[var(--border-hairline)] pt-3">
              <button
                type="button"
                onClick={() => setShowRules((prev) => !prev)}
                className="flex w-full flex-wrap items-center justify-between gap-2 text-start text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                  <span className="font-semibold text-[var(--text-primary)]">{t.btnRules}</span>
                </span>
                <span className="flex items-center gap-2">
                  {showRules ? (
                    <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  )}
                </span>
              </button>

              {showRules && (
                <div
                  className={`mt-4 grid gap-3.5 ${
                    isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  }`}
                >
                  <div className="space-y-1">
                    <label htmlFor="abjad-mode" className="block text-xs font-medium text-[var(--text-muted)]">
                      {t.lblAbjad}
                    </label>
                    <select
                      id="abjad-mode"
                      value={opts.abjadMode}
                      onChange={(e) => setOpts((o) => ({ ...o, abjadMode: e.target.value as AbjadMode }))}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <option value="mashriqi">{t.optMashriqi}</option>
                      <option value="maghribi">{t.optMaghribi}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="dir-mode" className="block text-xs font-medium text-[var(--text-muted)]">
                      {t.lblDirection}
                    </label>
                    <select
                      id="dir-mode"
                      value={opts.dirMode}
                      onChange={(e) => setOpts((o) => ({ ...o, dirMode: e.target.value as DirectionMode }))}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <option value="tard">{t.optTard}</option>
                      <option value="aks">{t.optAks}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="vowels-mode" className="block text-xs font-medium text-[var(--text-muted)]">
                      {t.lblVowels}
                    </label>
                    <select
                      id="vowels-mode"
                      value={opts.vowels}
                      onChange={(e) => setOpts((o) => ({ ...o, vowels: e.target.value as VowelsMode }))}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <option value="include">{t.optIncludeVowels}</option>
                      <option value="ignore">{t.optIgnoreVowels}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="shaddah-mode" className="block text-xs font-medium text-[var(--text-muted)]">
                      {t.lblShaddah}
                    </label>
                    <select
                      id="shaddah-mode"
                      value={opts.shaddah}
                      onChange={(e) => {
                        userOverrodeShaddahRef.current = true;
                        setOpts((o) => ({ ...o, shaddah: e.target.value as ShaddahMode }));
                      }}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <option value="ignore">{t.optIgnoreShaddah}</option>
                      <option value="same_pos">{t.optDoubleSamePos}</option>
                      <option value="extra_pos">{t.optDoubleExtraPos}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="ta-mode" className="block text-xs font-medium text-[var(--text-muted)]">
                      {t.lblTaMarbuta}
                    </label>
                    <select
                      id="ta-mode"
                      value={opts.taMarbuta}
                      onChange={(e) => setOpts((o) => ({ ...o, taMarbuta: e.target.value as TaMarbutaMode }))}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <option value="ha">{t.optTaHa}</option>
                      <option value="ta">{t.optTaTa}</option>
                      <option value="rank0">{t.optTaRank0}</option>
                      <option value="half_ht">{t.optTaHalf}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="hamza-mode" className="block text-xs font-medium text-[var(--text-muted)]">
                      {t.lblHamza}
                    </label>
                    <select
                      id="hamza-mode"
                      value={opts.hamza}
                      onChange={(e) => setOpts((o) => ({ ...o, hamza: e.target.value as HamzaMode }))}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <option value="alif">{t.optHamzaAlif}</option>
                      <option value="mim">{t.optHamzaMim}</option>
                      <option value="jim">{t.optHamzaJim}</option>
                      <option value="ignore">{t.optHamzaIgnore}</option>
                    </select>
                  </div>

                  <div className={`space-y-1 ${isMobile ? '' : 'sm:col-span-2 lg:col-span-2'}`}>
                    <label htmlFor="seated-hamza-mode" className="block text-xs font-medium text-[var(--text-muted)]">
                      {t.lblSeatedHamza}
                    </label>
                    <select
                      id="seated-hamza-mode"
                      value={opts.seatedHamza}
                      onChange={(e) =>
                        setOpts((o) => ({ ...o, seatedHamza: e.target.value as SeatedHamzaMode }))
                      }
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-primary)]"
                    >
                      <option value="carrier">{t.optSeatedCarrier}</option>
                      <option value="sound">{t.optSeatedSound}</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Active Workspace View */}
          <div className="min-h-[320px]">
            {activeTab === 'breakdown' && (
              <BreakdownTab result={result} lang={lang} t={t} isMobile={isMobile} />
            )}
            {activeTab === 'elements' && (
              <ElementsTab
                result={result}
                lang={lang}
                t={t}
                isMobile={isMobile}
                onSuffixChange={(suffix: SuffixMode) => setOpts((o) => ({ ...o, suffix }))}
                onPlanetOrderChange={(planetOrder: PlanetOrderMode) =>
                  setOpts((o) => ({ ...o, planetOrder }))
                }
              />
            )}
            {activeTab === 'awfaq' && (
              <AwfaqTab
                result={result}
                lang={lang}
                t={t}
                isMobile={isMobile}
                onCopyGrid={handleCopyGrid}
              />
            )}
            {activeTab === 'tables' && <ExplorerTab lang={lang} t={t} isMobile={isMobile} />}
            {activeTab === 'history' && (
              <HistoryTab
                history={history}
                lang={lang}
                t={t}
                onLoad={(text) => {
                  handlePreset(text);
                  setActiveTab('breakdown');
                }}
                onDelete={(id) => setHistory((prev) => prev.filter((item) => item.id !== id))}
                onClearAll={() => setHistory([])}
                onSaveCurrent={handleSaveHistory}
              />
            )}
          </div>
        </main>

        {/* Quiet Footer */}
        <footer className="mt-12 border-t border-[var(--border-hairline)] py-6">
          <div
            className={`mx-auto flex flex-wrap items-center justify-center gap-4 px-4 text-xs text-[var(--text-muted)] ${
              isMobile ? 'max-w-[430px]' : 'max-w-[1200px] sm:px-6'
            }`}
          >
            <span>{t.brandShort}</span>
          </div>
        </footer>

        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-[var(--accent)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-lg"
          >
            {toast}
          </div>
        )}
      </div>

      {/* Dedicated Print / PDF Layout */}
      <PrintReport ref={printRef} result={result} lang={lang} t={t} />
    </>
  );
}
