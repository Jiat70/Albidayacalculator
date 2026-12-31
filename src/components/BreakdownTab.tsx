import { useMemo, useState } from 'react';
import {
  buildIstintaq,
  CalculationResult,
  digitalRoot,
  ELEMENT_CSS_VAR,
  ELEMENTS,
  formatBreakdown,
  formatInt,
  formatNum,
  getMod4,
} from '../lib/calculator';
import { ElementKey, Lang, Translations } from '../lib/i18n';
import { ElementLabel } from './ElementLabel';

interface BreakdownTabProps {
  result: CalculationResult;
  lang: Lang;
  t: Translations;
  isMobile?: boolean;
}

export function BreakdownTab({ result, lang, t, isMobile = false }: BreakdownTabProps) {
  const [elementFilter, setElementFilter] = useState<'all' | ElementKey>('all');

  const filteredLetters = useMemo(() => {
    return result.letterRows.filter((r) => {
      if (elementFilter !== 'all') {
        if (r.isTaMarbuta) return elementFilter === 'Fire' || elementFilter === 'Earth';
        return r.element === elementFilter;
      }
      return true;
    });
  }, [result.letterRows, elementFilter]);

  const isAr = lang === 'ar';
  const numCls = isAr ? 'font-arabic tabular-nums' : 'font-mono-num';
  const kpiNumCls = isAr ? 'font-arabic tabular-nums text-4xl leading-tight' : 'font-mono-num text-3xl';

  return (
    <div className="space-y-8">
      {/* 4-Column Full-Width KPI Summary Strip (Single elevation, hairline dividers) */}
      <section className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div
          className={`grid divide-y divide-[var(--border-hairline)] ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4'
          }`}
        >
          <div
            className={`p-4 sm:p-5 ${
              isMobile ? '' : 'sm:border-e sm:border-b sm:border-[var(--border-hairline)] lg:border-b-0'
            }`}
          >
            <div className="text-xs font-medium text-[var(--text-muted)]">{t.cardLetters}</div>
            <div className={`${kpiNumCls} mt-1.5 font-semibold tracking-tight text-[var(--text-primary)]`}>
              {formatInt(result.globalPos, lang)}
            </div>
            <div className={`${numCls} mt-1 text-xs text-[var(--text-secondary)]`}>
              {t.thCycle} ×{formatInt(result.maxCycle, lang)}
            </div>
          </div>

          <div
            className={`p-4 sm:p-5 ${
              isMobile ? '' : 'sm:border-b sm:border-[var(--border-hairline)] lg:border-e lg:border-b-0'
            }`}
          >
            <div className="text-xs font-medium text-[var(--text-muted)]">{t.cardAbjad}</div>
            <div className={`${kpiNumCls} mt-1.5 font-semibold tracking-tight text-[var(--accent-text)]`}>
              {formatNum(result.totalAbjad, lang)}
            </div>
            <div lang="ar" dir="rtl" className="font-arabic mt-1.5 text-right text-2xl leading-relaxed text-[var(--text-primary)]">
              {buildIstintaq(result.totalAbjad, result.opts.abjadMode, result.opts.suffix)}
            </div>
          </div>

          <div
            className={`p-4 sm:p-5 ${
              isMobile ? '' : 'sm:border-e sm:border-[var(--border-hairline)]'
            }`}
          >
            <div className="text-xs font-medium text-[var(--text-muted)]">{t.cardTukhi}</div>
            <div className={`${kpiNumCls} mt-1.5 font-semibold tracking-tight text-[var(--accent-text)]`}>
              {formatNum(result.totalTukhi, lang)}
            </div>
            <div lang="ar" dir="rtl" className="font-arabic mt-1.5 text-right text-2xl leading-relaxed text-[var(--text-primary)]">
              {buildIstintaq(result.totalTukhi, result.opts.abjadMode, result.opts.suffix)}
            </div>
          </div>

          <div className="p-4 sm:p-5">
            <div className="text-xs font-medium text-[var(--text-muted)]">{t.cardRoot}</div>
            <div className={`${kpiNumCls} mt-1.5 font-semibold tracking-tight text-[var(--text-primary)]`}>
              {formatInt(digitalRoot(result.totalAbjad), lang)} / {formatInt(digitalRoot(result.totalTukhi), lang)}
            </div>
            <div className={`${isAr ? 'font-arabic text-sm' : 'text-xs'} mt-1 flex flex-wrap items-center gap-2 text-[var(--text-secondary)]`}>
              {(() => {
                const m4A = getMod4(result.totalAbjad, lang);
                const m4T = getMod4(result.totalTukhi, lang);
                return (
                  <>
                    <span>{m4A.element && typeof m4A.rem4 === 'number' ? `${formatInt(m4A.rem4, lang)} · ${m4A.label}` : '—'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{m4T.element && typeof m4T.rem4 === 'number' ? `${formatInt(m4T.rem4, lang)} · ${m4T.label}` : '—'}</span>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* Elemental Balance */}
      <section>
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              {t.hdrElementBalance}
            </h2>
            <span className={`${numCls} ${isAr ? 'text-sm' : 'text-xs'} text-[var(--text-muted)]`}>
              {formatNum(result.globalPos, lang)} {t.thLetters.toLowerCase()}
            </span>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            {/* Stacked proportion bar */}
            <div className="mb-6 flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              {ELEMENTS.map((el) => {
                const pct = result.globalPos > 0 ? (result.elementData[el].count / result.globalPos) * 100 : 0;
                return (
                  <div
                    key={el}
                    style={{
                      width: `${pct}%`,
                      backgroundColor: ELEMENT_CSS_VAR[el],
                    }}
                    className="h-full transition-all duration-200"
                    title={`${t.el[el]}: ${formatInt(pct, lang)}%`}
                  />
                );
              })}
            </div>

            <div className="space-y-4">
              {ELEMENTS.map((el) => {
                const d = result.elementData[el];
                const pct = result.globalPos > 0 ? Math.round((d.count / result.globalPos) * 100) : 0;
                return (
                  <div key={el} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <ElementLabel element={el} label={t.el[el]} />
                      <div className={`${numCls} ${isAr ? 'text-sm' : 'text-xs'} flex items-center gap-2 text-[var(--text-secondary)]`}>
                        <span>{formatNum(d.count, lang)}</span>
                        <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                        <span className="text-[var(--text-primary)] font-medium">{formatInt(pct, lang)}%</span>
                        <span aria-hidden="true" className="text-[var(--text-muted)]">/</span>
                        <span className="text-[var(--text-muted)]">
                          {formatNum(d.abjad, lang)} / {formatNum(d.tukhi, lang)}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: ELEMENT_CSS_VAR[el],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
      </section>

      {/* Letter-by-Letter Breakdown */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            {t.hdrTokenBreakdown}
          </h2>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--bg-subtle)] p-1 border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setElementFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                elementFilter === 'all'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.optAllElements} ({formatInt(result.letterRows.length, lang)})
            </button>
            {ELEMENTS.map((el) => (
              <button
                key={el}
                type="button"
                onClick={() => setElementFilter(el)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  elementFilter === el
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.el[el]}
              </button>
            ))}
          </div>
        </div>

        <div className="table-scroll overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-muted)]">
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thPos}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thCycle}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thRow}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thLetter}</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thRule}</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thElement}</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">{t.thAbjad}</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">{t.thTukhi}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {filteredLetters.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
                    {t.noData}
                  </td>
                </tr>
              ) : (
                filteredLetters.map((r) => (
                  <tr key={`${r.pos}-${r.display}`} className="transition-colors hover:bg-[var(--bg-hover)]">
                    <td className={`${numCls} ${isAr ? 'text-sm' : 'text-xs'} px-3.5 py-2.5 text-center text-[var(--text-muted)]`}>
                      {formatInt(r.pos, lang)}
                    </td>
                    <td className={`${numCls} ${isAr ? 'text-sm' : 'text-xs'} px-3.5 py-2.5 text-center text-[var(--text-secondary)]`}>
                      ×{formatInt(r.cycle, lang)}
                    </td>
                    <td className={`${numCls} ${isAr ? 'text-sm' : 'text-xs'} px-3.5 py-2.5 text-center text-[var(--text-primary)]`}>
                      {formatInt(r.rowUsed, lang)}
                    </td>
                    <td lang="ar" dir="rtl" className="font-arabic px-4 py-3 text-center text-3xl leading-[1.9] text-[var(--text-primary)]">
                      {r.display}
                    </td>
                    <td className={`${numCls} ${isAr ? 'text-sm' : 'text-xs'} px-3.5 py-2.5 text-start text-[var(--text-secondary)] whitespace-nowrap`}>
                      {formatBreakdown(r.breakdown, lang)}
                    </td>
                    <td className="px-3.5 py-2.5 text-start whitespace-nowrap">
                      {r.isTaMarbuta ? (
                        <span className="inline-flex items-center gap-2">
                          <ElementLabel element="Fire" label={t.el.Fire} suffix="(½)" />
                          <ElementLabel element="Earth" label={t.el.Earth} suffix="(½)" />
                        </span>
                      ) : (
                        <ElementLabel
                          element={r.element as ElementKey}
                          label={t.el[r.element as ElementKey]}
                        />
                      )}
                    </td>
                    <td className={`${numCls} ${isAr ? 'text-base' : ''} px-3.5 py-2.5 text-end text-[var(--text-primary)] whitespace-nowrap`}>
                      {formatNum(r.abjadVal, lang)}
                    </td>
                    <td className={`${numCls} ${isAr ? 'text-base' : ''} px-3.5 py-2.5 text-end font-semibold text-[var(--accent-text)] whitespace-nowrap`}>
                      {formatNum(r.tukhiVal, lang)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
