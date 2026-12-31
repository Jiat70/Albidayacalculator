import { useMemo, useState } from 'react';
import { ArrowUpRight, BookmarkPlus, Search, Trash2 } from 'lucide-react';
import { formatNum, formatTextNums, HistoryItem, toWesternDigits } from '../lib/calculator';
import { Lang, Translations } from '../lib/i18n';

interface HistoryTabProps {
  history: HistoryItem[];
  lang: Lang;
  t: Translations;
  onLoad: (text: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onSaveCurrent: () => void;
}

export function HistoryTab({
  history,
  lang,
  t,
  onLoad,
  onDelete,
  onClearAll,
  onSaveCurrent,
}: HistoryTabProps) {
  const [query, setQuery] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const isAr = lang === 'ar';
  const numCls = isAr ? 'font-arabic tabular-nums text-base' : 'font-mono-num';

  const filtered = useMemo(() => {
    const rawQ = query.trim();
    const q = toWesternDigits(rawQ).toLowerCase();
    if (!rawQ) return history;
    return history.filter(
      (item) =>
        item.text.includes(rawQ) ||
        toWesternDigits(item.date).toLowerCase().includes(q) ||
        formatTextNums(item.date, lang).toLowerCase().includes(rawQ.toLowerCase()) ||
        String(Math.round(item.abjad)).includes(q) ||
        String(Math.round(item.tukhi)).includes(q),
    );
  }, [history, query, lang]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
          {t.hdrHistory}
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          {history.length > 0 && (
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchHistory}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-1.5 ps-8 pe-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          )}

          {history.length > 0 &&
            (confirmClear ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="rounded-lg border border-[var(--el-fire)] bg-[var(--el-fire-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--el-fire)] whitespace-nowrap"
                >
                  {t.btnConfirmClear}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap"
                >
                  {t.btnCancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap transition-colors hover:border-[var(--el-fire)] hover:text-[var(--el-fire)]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.btnClearHistory}</span>
              </button>
            ))}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-14 text-center">
          <p className="max-w-sm text-sm text-[var(--text-muted)]">{t.noHistory}</p>
          <button
            type="button"
            onClick={onSaveCurrent}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
            <span>{t.saveCurrent}</span>
          </button>
        </div>
      ) : (
        <div className="table-scroll overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-muted)]">
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thDate}</th>
                <th className="px-4 py-3 text-start">{t.thText}</th>
                <th className="px-4 py-3 text-end whitespace-nowrap">{t.thAbjad}</th>
                <th className="px-4 py-3 text-end whitespace-nowrap">{t.thTukhi}</th>
                <th className="px-4 py-3 text-end whitespace-nowrap">{t.thActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
                    {t.noHistory}
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-[var(--bg-hover)]">
                    <td className={`${isAr ? 'font-arabic text-sm' : 'font-mono-num text-xs'} px-4 py-3 text-[var(--text-muted)] whitespace-nowrap`}>
                      {formatTextNums(item.date, lang)}
                    </td>
                    <td lang="ar" dir="rtl" className="font-arabic px-4 py-3.5 text-start text-2xl leading-[1.9] text-[var(--text-primary)]">
                      {item.text}
                    </td>
                    <td className={`${numCls} px-4 py-3 text-end text-[var(--text-primary)] whitespace-nowrap`}>
                      {formatNum(item.abjad, lang)}
                    </td>
                    <td className={`${numCls} px-4 py-3 text-end font-semibold text-[var(--accent-text)] whitespace-nowrap`}>
                      {formatNum(item.tukhi, lang)}
                    </td>
                    <td className="px-4 py-3 text-end whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onLoad(item.text)}
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                        >
                          <span>{t.load}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(item.id)}
                          aria-label={t.del}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1.5 text-[var(--text-muted)] transition-colors hover:border-[var(--el-fire)] hover:text-[var(--el-fire)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
