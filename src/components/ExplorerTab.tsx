import { useMemo, useState } from 'react';
import { formatInt, formatNum, formatTextNums, getRankBaseValue, getVowelValue, RANKS } from '../lib/calculator';
import { ElementKey, Lang, Translations } from '../lib/i18n';
import { ElementLabel } from './ElementLabel';

interface ExplorerTabProps {
  lang: Lang;
  t: Translations;
  isMobile?: boolean;
}

const ROW_ELEMENTS: ElementKey[] = ['Fire', 'Air', 'Water', 'Earth'];
const RANK_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'vowels'];

export function ExplorerTab({ lang, t, isMobile = false }: ExplorerTabProps) {
  const [selectedRank, setSelectedRank] = useState<string>('1');
  const [squareFilter, setSquareFilter] = useState<number>(0);
  const isAr = lang === 'ar';
  const numCls = isAr ? 'font-arabic tabular-nums text-base' : 'font-mono-num';

  const rows = useMemo(() => {
    const startRow = squareFilter === 0 ? 1 : (squareFilter - 1) * 16 + 1;
    const endRow = squareFilter === 0 ? 64 : squareFilter * 16;
    const list: number[] = [];
    for (let r = startRow; r <= endRow; r++) list.push(r);
    return list;
  }, [squareFilter]);

  const squareShortLabels = [
    `${formatInt(1, lang)} · ${t.el.Fire}`,
    `${formatInt(2, lang)} · ${t.el.Air}`,
    `${formatInt(3, lang)} · ${t.el.Water}`,
    `${formatInt(4, lang)} · ${t.el.Earth}`,
  ];

  return (
    <div className="space-y-5">
      <div
        className={`grid gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 ${
          isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
        }`}
      >
        <div className="space-y-1.5">
          <label htmlFor="rank-select" className="block text-xs font-medium text-[var(--text-muted)]">
            {t.lblSelectTable}
          </label>
          <select
            id="rank-select"
            value={selectedRank}
            onChange={(e) => setSelectedRank(e.target.value)}
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-sm text-[var(--text-primary)]"
          >
            {RANK_KEYS.map((rk) => (
              <option key={rk} value={rk}>
                {t.rankNames[rk]}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="square-select" className="block text-xs font-medium text-[var(--text-muted)]">
            {t.lblSelectSquare}
          </label>
          <select
            id="square-select"
            value={squareFilter}
            onChange={(e) => setSquareFilter(Number(e.target.value))}
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-sm text-[var(--text-primary)]"
          >
            {t.squares.map((sqLabel, idx) => (
              <option key={idx} value={idx}>
                {sqLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-scroll max-h-[68vh] overflow-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <table className="w-full border-collapse text-sm">
          <thead className="sticky top-0 z-10 border-b border-[var(--border-strong)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-muted)]">
            {selectedRank === 'vowels' ? (
              <tr>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thSquare}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thTard}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thAks}</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thElement}</th>
                <th className="font-arabic px-3.5 py-3 text-end text-base whitespace-nowrap">ـَ (½ا)</th>
                <th className="font-arabic px-3.5 py-3 text-end text-base whitespace-nowrap">ـِ (½ي)</th>
                <th className="font-arabic px-3.5 py-3 text-end text-base whitespace-nowrap">ـُ (½و)</th>
                <th className="font-arabic px-3.5 py-3 text-end text-base whitespace-nowrap">ـً</th>
                <th className="font-arabic px-3.5 py-3 text-end text-base whitespace-nowrap">ـٍ</th>
                <th className="font-arabic px-3.5 py-3 text-end text-base whitespace-nowrap">ـٌ</th>
              </tr>
            ) : selectedRank === '0' ? (
              <tr>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thSquare}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thTard}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thAks}</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thElement}</th>
                <th className="font-arabic px-3.5 py-3 text-end text-base whitespace-nowrap">{t.thTaRank0}</th>
                <th className={`${numCls} px-3.5 py-3 text-end whitespace-nowrap`}>{formatTextNums('(هـ+ت)÷2', lang)}</th>
              </tr>
            ) : (
              <tr>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thSquare}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thTard}</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">{t.thAks}</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">{t.thElement}</th>
                {RANKS[Number(selectedRank)].map((ch, idx) => (
                  <th key={ch} className="px-3.5 py-3 text-end whitespace-nowrap">
                    <span lang="ar" dir="rtl" className="font-arabic text-2xl text-[var(--text-primary)]">{ch}</span>{' '}
                    <span className={`${isAr ? 'font-arabic text-xs' : 'font-mono-num text-[11px]'} text-[var(--text-muted)]`}>
                      ×{formatInt(idx + 1, lang)}
                    </span>
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {rows.map((r) => {
              const sq = Math.floor((r - 1) / 16);
              const el = ROW_ELEMENTS[(r - 1) % 4];
              const isSquareBoundary = r % 16 === 0 && r !== 64 && squareFilter === 0;
              const boundaryClass = isSquareBoundary ? 'border-b-2 border-b-[var(--border-strong)]' : '';

              if (selectedRank === 'vowels') {
                return (
                  <tr key={r} className={`hover:bg-[var(--bg-hover)] ${boundaryClass}`}>
                    <td className="px-3.5 py-2 text-xs text-[var(--text-muted)] whitespace-nowrap">{squareShortLabels[sq]}</td>
                    <td className={`${numCls} px-3.5 py-2 text-center font-semibold text-[var(--text-primary)]`}>{formatInt(r, lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-center text-[var(--text-muted)]`}>{formatInt(65 - r, lang)}</td>
                    <td className="px-3.5 py-2 whitespace-nowrap"><ElementLabel element={el} label={t.el[el]} /></td>
                    <td className={`${numCls} px-3.5 py-2 text-end text-[var(--text-primary)]`}>{formatNum(getVowelValue('\u064E', r, 1), lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-end text-[var(--text-primary)]`}>{formatNum(getVowelValue('\u0650', r, 1), lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-end text-[var(--text-primary)]`}>{formatNum(getVowelValue('\u064F', r, 1), lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-end text-[var(--accent-text)]`}>{formatNum(getVowelValue('\u064B', r, 1), lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-end text-[var(--accent-text)]`}>{formatNum(getVowelValue('\u064D', r, 1), lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-end text-[var(--accent-text)]`}>{formatNum(getVowelValue('\u064C', r, 1), lang)}</td>
                  </tr>
                );
              }

              if (selectedRank === '0') {
                return (
                  <tr key={r} className={`hover:bg-[var(--bg-hover)] ${boundaryClass}`}>
                    <td className="px-3.5 py-2 text-xs text-[var(--text-muted)] whitespace-nowrap">{squareShortLabels[sq]}</td>
                    <td className={`${numCls} px-3.5 py-2 text-center font-semibold text-[var(--text-primary)]`}>{formatInt(r, lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-center text-[var(--text-muted)]`}>{formatInt(65 - r, lang)}</td>
                    <td className="px-3.5 py-2 whitespace-nowrap"><ElementLabel element={el} label={t.el[el]} /></td>
                    <td className={`${numCls} px-3.5 py-2 text-end font-semibold text-[var(--text-primary)]`}>{formatNum(getRankBaseValue(0, r), lang)}</td>
                    <td className={`${numCls} px-3.5 py-2 text-end text-[var(--accent-text)]`}>{formatNum((getRankBaseValue(5, r) * 3 + getRankBaseValue(4, r)) / 2, lang)}</td>
                  </tr>
                );
              }

              const rank = Number(selectedRank);
              const base = getRankBaseValue(rank, r);
              const cols = RANKS[rank];
              return (
                <tr key={r} className={`hover:bg-[var(--bg-hover)] ${boundaryClass}`}>
                  <td className="px-3.5 py-2 text-xs text-[var(--text-muted)] whitespace-nowrap">{squareShortLabels[sq]}</td>
                  <td className={`${numCls} px-3.5 py-2 text-center font-semibold text-[var(--text-primary)]`}>{formatInt(r, lang)}</td>
                  <td className={`${numCls} px-3.5 py-2 text-center text-[var(--text-muted)]`}>{formatInt(65 - r, lang)}</td>
                  <td className="px-3.5 py-2 whitespace-nowrap"><ElementLabel element={el} label={t.el[el]} /></td>
                  {cols.map((_, idx) => (
                    <td key={idx} className={`${numCls} px-3.5 py-2 text-end text-[var(--text-primary)] whitespace-nowrap`}>
                      {formatInt(base * (idx + 1), lang)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
