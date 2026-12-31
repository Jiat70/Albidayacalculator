import { useState } from 'react';
import { Copy } from 'lucide-react';
import {
  buildAzlanWafq,
  buildMuthallathWafq,
  CalculationResult,
  formatInt,
  formatNum,
  formatTextNums,
  WafqData,
  WafqSizeMode,
} from '../lib/calculator';
import { Lang, Translations } from '../lib/i18n';

interface AwfaqTabProps {
  result: CalculationResult;
  lang: Lang;
  t: Translations;
  isMobile?: boolean;
  onCopyGrid: (text: string) => void;
}

function formatWafqValue(val: number, lang: Lang, useFormatNum = false): string {
  return useFormatNum ? formatNum(val, lang) : formatInt(val, lang);
}

function WafqCard({
  title,
  wafq,
  lang,
  t,
  onCopyGrid,
}: {
  title: string;
  wafq: WafqData;
  lang: Lang;
  t: Translations;
  onCopyGrid: (text: string) => void;
}) {
  const [hoverRow, setHoverRow] = useState<number | null>(null);
  const [hoverCol, setHoverCol] = useState<number | null>(null);

  const isAr = lang === 'ar';
  const fmt = (n: number) => formatWafqValue(n, lang);
  const wafqTypeLabel = formatTextNums(wafq.type, lang);

  const rowSums = wafq.grid.map((row) => row.reduce((acc, c) => acc + c.val, 0));
  const jabrText =
    wafq.rem === 0 || wafq.jabrHouse === null
      ? t.exactLabel
      : `${t.wafqRemLabel} ${fmt(wafq.rem)} → ${t.wafqHouseLabel}${isAr ? ' ' : ''}${fmt(wafq.jabrHouse)}`;

  const handleCopy = () => {
    const lines = [
      `${title} [${wafqTypeLabel}] (${fmt(wafq.target)})`,
      `${t.wafqMiftah}: ${fmt(wafq.miftah)} | ${t.wafqMighlaq}: ${fmt(wafq.mighlaq)} | ${t.wafqJabr}: ${jabrText}`,
      ...wafq.grid.map((row) => row.map((c) => fmt(c.val)).join('\t')),
    ];
    onCopyGrid(lines.join('\n'));
  };

  return (
    <div className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
      <div className="mb-1.5 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            {title}{' '}
            <span className={`${isAr ? 'font-arabic' : 'font-mono-num'} font-normal text-[var(--text-muted)]`}>
              [{wafqTypeLabel}]
            </span>
          </h3>
          <div className={`${isAr ? 'font-arabic text-2xl leading-tight' : 'font-mono-num text-lg'} mt-0.5 font-semibold text-[var(--accent-text)]`}>
            {fmt(wafq.target)}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>{t.copyGrid}</span>
        </button>
      </div>

      <div className={`${isAr ? 'font-arabic text-sm' : 'font-mono-num text-xs'} mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[var(--text-muted)]`}>
        <span>
          {t.wafqMiftah}: <strong className="text-[var(--text-primary)]">{fmt(wafq.miftah)}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          {t.wafqMighlaq}: <strong className="text-[var(--text-primary)]">{fmt(wafq.mighlaq)}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          {t.wafqJabr}: <strong className={wafq.rem !== 0 ? 'text-[var(--accent-text)]' : 'text-[var(--text-primary)]'}>{jabrText}</strong>
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-[var(--border-strong)]">
        <table
          className="w-full border-collapse"
          onMouseLeave={() => {
            setHoverRow(null);
            setHoverCol(null);
          }}
        >
          <tbody>
            {wafq.grid.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => {
                  const isCross = hoverRow === rIdx || hoverCol === cIdx;
                  return (
                    <td
                      key={cell.house}
                      dir={isAr ? 'rtl' : 'ltr'}
                      onMouseEnter={() => {
                        setHoverRow(rIdx);
                        setHoverCol(cIdx);
                      }}
                      title={`${t.wafqHouseLabel} ${fmt(cell.house)}${cell.hasJabr ? ` (+${formatInt(1, lang)} ${t.wafqJabr})` : ''}`}
                      className={`border border-[var(--border-hairline)] px-2 py-3 text-center font-semibold transition-colors ${
                        isAr ? 'font-arabic text-xl leading-none sm:text-2xl' : 'font-mono-num text-sm sm:text-base'
                      } ${
                        cell.hasJabr
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                          : isCross
                            ? 'bg-[var(--bg-hover)] text-[var(--text-primary)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      {fmt(cell.val)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`${isAr ? 'font-arabic text-sm' : 'font-mono-num text-[11px]'} mt-2.5 flex items-center justify-between text-[var(--text-muted)]`}>
        <span>{t.rowSumLabel}</span>
        <span>{fmt(hoverRow !== null ? rowSums[hoverRow] : rowSums[0])}</span>
      </div>
    </div>
  );
}

function ElementalLatinCard({
  title,
  fire,
  earth,
  air,
  water,
  total,
  lang,
  t,
  onCopyGrid,
}: {
  title: string;
  fire: number;
  earth: number;
  air: number;
  water: number;
  total: number;
  lang: Lang;
  t: Translations;
  onCopyGrid: (text: string) => void;
}) {
  const isAr = lang === 'ar';
  const fmt = (n: number) => formatWafqValue(n, lang, true);

  const rows = [
    [fire, earth, air, water],
    [air, water, fire, earth],
    [water, air, earth, fire],
    [earth, fire, water, air],
  ];

  const handleCopy = () => {
    const lines = [
      `${title} (${fmt(total)})`,
      ...rows.map((r) => r.map((v) => fmt(v)).join('\t')),
    ];
    onCopyGrid(lines.join('\n'));
  };

  return (
    <div className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
      <div className="mb-1.5 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h3>
          <div className={`${isAr ? 'font-arabic text-2xl leading-tight' : 'font-mono-num text-lg'} mt-0.5 font-semibold text-[var(--accent-text)]`}>
            {fmt(total)}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>{t.copyGrid}</span>
        </button>
      </div>

      <div className={`${isAr ? 'font-arabic text-sm' : 'font-mono-num text-xs'} mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[var(--text-muted)]`}>
        <span>{t.el.Fire}: {fmt(fire)}</span>
        <span aria-hidden="true">·</span>
        <span>{t.el.Earth}: {fmt(earth)}</span>
        <span aria-hidden="true">·</span>
        <span>{t.el.Air}: {fmt(air)}</span>
        <span aria-hidden="true">·</span>
        <span>{t.el.Water}: {fmt(water)}</span>
      </div>

      <div className="overflow-hidden rounded-lg border border-[var(--border-strong)]">
        <table className="w-full border-collapse">
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((val, cIdx) => (
                  <td
                    key={cIdx}
                    dir={isAr ? 'rtl' : 'ltr'}
                    className={`border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-3 text-center font-semibold text-[var(--text-primary)] ${
                      isAr ? 'font-arabic text-xl leading-none sm:text-2xl' : 'font-mono-num text-sm sm:text-base'
                    }`}
                  >
                    {fmt(val)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={`${isAr ? 'font-arabic text-sm' : 'font-mono-num text-[11px]'} mt-2.5 flex items-center justify-between text-[var(--text-muted)]`}>
        <span>{t.rowSumLabel}</span>
        <span>{fmt(fire + earth + air + water)}</span>
      </div>
    </div>
  );
}

const CUSTOM_PRESETS = [66, 110, 313, 786, 1000];

export function AwfaqTab({ result, lang, t, isMobile = false, onCopyGrid }: AwfaqTabProps) {
  const [sizeMode, setSizeMode] = useState<WafqSizeMode>('4x4');
  const [customInput, setCustomInput] = useState<string>('786');

  const isAr = lang === 'ar';
  const customNum = parseFloat(customInput);
  const d = result.elementData;

  const cards: Array<{ label: string; value: number }> = [];
  if (result.totalAbjad > 0) {
    cards.push({ label: t.cardAbjad, value: result.totalAbjad });
    cards.push({ label: t.cardTukhi, value: result.totalTukhi });
    cards.push({ label: t.el.Fire, value: Math.round(d.Fire.abjad) });
    cards.push({ label: t.el.Earth, value: Math.round(d.Earth.abjad) });
    cards.push({ label: t.el.Air, value: Math.round(d.Air.abjad) });
    cards.push({ label: t.el.Water, value: Math.round(d.Water.abjad) });
  }

  const show4x4 = sizeMode === '4x4' || sizeMode === 'both';
  const show3x3 = sizeMode === '3x3' || sizeMode === 'both';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            {t.hdrWafq}
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{t.subWafq}</p>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-[var(--text-muted)]">{t.lblWafqSize}</div>
            <div className="flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5">
              {(
                [
                  { id: '4x4', label: t.wafqAzlanLabel },
                  { id: '3x3', label: t.wafqMuthallathLabel },
                  { id: 'both', label: t.wafqBothLabel },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSizeMode(opt.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    sizeMode === opt.id
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="custom-wafq-input" className="block text-xs font-medium text-[var(--text-muted)]">
              {t.lblCustomNum}
            </label>
            <div className="flex items-center gap-1.5">
              <input
                id="custom-wafq-input"
                type="number"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                className="font-mono-num w-28 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)]"
              />
              <div className="hidden items-center gap-1 sm:flex">
                {CUSTOM_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCustomInput(String(n))}
                    className={`${isAr ? 'font-arabic text-sm' : 'font-mono-num text-xs'} rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1.5 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]`}
                  >
                    {formatWafqValue(n, lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`grid gap-5 ${
          isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
        }`}
      >
        {result.totalAbjad > 0 && (
          <>
            {show4x4 && (
              <WafqCard
                title={t.cardAbjad}
                wafq={buildAzlanWafq(result.totalAbjad)}
                lang={lang}
                t={t}
                onCopyGrid={onCopyGrid}
              />
            )}
            {show3x3 && (
              <WafqCard
                title={t.cardAbjad}
                wafq={buildMuthallathWafq(result.totalAbjad)}
                lang={lang}
                t={t}
                onCopyGrid={onCopyGrid}
              />
            )}
            {show4x4 && (
              <WafqCard
                title={t.cardTukhi}
                wafq={buildAzlanWafq(result.totalTukhi)}
                lang={lang}
                t={t}
                onCopyGrid={onCopyGrid}
              />
            )}
            {show3x3 && (
              <WafqCard
                title={t.cardTukhi}
                wafq={buildMuthallathWafq(result.totalTukhi)}
                lang={lang}
                t={t}
                onCopyGrid={onCopyGrid}
              />
            )}

            <ElementalLatinCard
              title={`${isAr ? '٤×٤' : '4×4'} ${t.el.Fire} / ${t.el.Earth} / ${t.el.Air} / ${t.el.Water}`}
              fire={Math.round(d.Fire.abjad)}
              earth={Math.round(d.Earth.abjad)}
              air={Math.round(d.Air.abjad)}
              water={Math.round(d.Water.abjad)}
              total={Math.round(result.totalAbjad)}
              lang={lang}
              t={t}
              onCopyGrid={onCopyGrid}
            />

            {cards.slice(2).map((c) => (
              <span key={c.label} className="contents">
                {show4x4 && (
                  <WafqCard
                    title={c.label}
                    wafq={buildAzlanWafq(c.value)}
                    lang={lang}
                    t={t}
                    onCopyGrid={onCopyGrid}
                  />
                )}
                {show3x3 && (
                  <WafqCard
                    title={c.label}
                    wafq={buildMuthallathWafq(c.value)}
                    lang={lang}
                    t={t}
                    onCopyGrid={onCopyGrid}
                  />
                )}
              </span>
            ))}
          </>
        )}

        {!isNaN(customNum) && (
          <>
            {show4x4 && (
              <WafqCard
                title={t.wafqCustomTitle}
                wafq={buildAzlanWafq(customNum)}
                lang={lang}
                t={t}
                onCopyGrid={onCopyGrid}
              />
            )}
            {show3x3 && (
              <WafqCard
                title={t.wafqCustomTitle}
                wafq={buildMuthallathWafq(customNum)}
                lang={lang}
                t={t}
                onCopyGrid={onCopyGrid}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
