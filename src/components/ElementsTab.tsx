import {
  ABJAD_ORDER,
  buildIstintaq,
  CalculationResult,
  ELEMENTS,
  formatInt,
  formatNum,
  getAstroData,
  PLANET_KEYS_CLASSICAL,
  PlanetOrderMode,
  SuffixMode,
} from '../lib/calculator';
import { ElementKey, Lang, Translations } from '../lib/i18n';
import { ElementLabel } from './ElementLabel';

interface ElementsTabProps {
  result: CalculationResult;
  lang: Lang;
  t: Translations;
  isMobile?: boolean;
  onSuffixChange: (suffix: SuffixMode) => void;
  onPlanetOrderChange: (order: PlanetOrderMode) => void;
}

export function ElementsTab({
  result,
  lang,
  t,
  isMobile = false,
  onSuffixChange,
  onPlanetOrderChange,
}: ElementsTabProps) {
  const totalAbjadRounded = Math.round(result.totalAbjad);
  const totalTukhiRounded = Math.round(result.totalTukhi);

  const astroAbjad = getAstroData(totalAbjadRounded, result.opts.planetOrder, lang);
  const astroTukhi = getAstroData(totalTukhiRounded, result.opts.planetOrder, lang);

  const groups: Record<ElementKey, string[]> = { Fire: [], Earth: [], Air: [], Water: [] };
  ABJAD_ORDER[result.opts.abjadMode].forEach(([ch], idx) => {
    groups[ELEMENTS[idx % 4]].push(ch);
  });

  const isAr = lang === 'ar';
  const numCls = isAr ? 'font-arabic tabular-nums text-base' : 'font-mono-num';
  const fmtAstroRem = (v: number | '—') => (typeof v === 'number' ? formatInt(v, lang) : '—');

  return (
    <div className="space-y-8">
      {/* Controls & 4 Elements Table */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            {t.hdrElements}
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)]">{t.lblSuffix}</span>
              <div className="flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5">
                {(['ائيل', 'طيش'] as SuffixMode[]).map((sfx) => (
                  <button
                    key={sfx}
                    type="button"
                    onClick={() => onSuffixChange(sfx)}
                    className={`font-arabic rounded-md px-3 py-1 text-sm whitespace-nowrap transition-colors ${
                      result.opts.suffix === sfx
                        ? 'bg-[var(--bg-surface)] font-semibold text-[var(--accent-text)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    ـ{sfx}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)]">{t.lblPlanetOrder}</span>
              <select
                value={result.opts.planetOrder}
                onChange={(e) => onPlanetOrderChange(e.target.value as PlanetOrderMode)}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="classical">{t.optPlanetClassical}</option>
                <option value="weekday">{t.optPlanetWeekday}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="table-scroll overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-muted)]">
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thElement}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thExtracted}</th>
                <th className="px-4 py-3 text-end whitespace-nowrap">{t.thCount}</th>
                <th className="px-4 py-3 text-end whitespace-nowrap">{t.thAbjad}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thIstAbjad}</th>
                <th className="px-4 py-3 text-end whitespace-nowrap">{t.thTukhi}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thIstTukhi}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {ELEMENTS.map((el) => {
                const d = result.elementData[el];
                const rAbjad = Math.round(d.abjad);
                const rTukhi = Math.round(d.tukhi);
                return (
                  <tr key={el} className="transition-colors hover:bg-[var(--bg-hover)]">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <ElementLabel element={el} label={t.el[el]} />
                    </td>
                    <td lang="ar" dir="rtl" className="font-arabic px-4 py-3.5 text-start text-2xl leading-[2.1] text-[var(--text-primary)]">
                      {d.letters.length ? d.letters.join('  ') : '—'}
                    </td>
                    <td className={`${numCls} px-4 py-3 text-end text-[var(--text-secondary)]`}>
                      {formatNum(d.count, lang)}
                    </td>
                    <td className={`${numCls} px-4 py-3 text-end font-semibold text-[var(--text-primary)]`}>
                      {formatInt(rAbjad, lang)}
                    </td>
                    <td lang="ar" dir="rtl" className="font-arabic px-4 py-3.5 text-start text-2xl leading-[1.9] text-[var(--accent-text)] whitespace-nowrap">
                      {buildIstintaq(rAbjad, result.opts.abjadMode, result.opts.suffix)}
                    </td>
                    <td className={`${numCls} px-4 py-3 text-end font-semibold text-[var(--text-primary)]`}>
                      {formatInt(rTukhi, lang)}
                    </td>
                    <td lang="ar" dir="rtl" className="font-arabic px-4 py-3.5 text-start text-2xl leading-[1.9] text-[var(--accent-text)] whitespace-nowrap">
                      {buildIstintaq(rTukhi, result.opts.abjadMode, result.opts.suffix)}
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-[var(--bg-subtle)] font-semibold">
                <td className="px-4 py-3 text-[var(--text-primary)]">{t.totalLabel}</td>
                <td className="px-4 py-3 text-[var(--text-muted)]">—</td>
                <td className={`${numCls} px-4 py-3 text-end text-[var(--text-primary)]`}>
                  {formatNum(result.globalPos, lang)}
                </td>
                <td className={`${numCls} px-4 py-3 text-end text-[var(--accent-text)]`}>
                  {formatInt(totalAbjadRounded, lang)}
                </td>
                <td lang="ar" dir="rtl" className="font-arabic px-4 py-3.5 text-start text-2xl leading-[1.9] text-[var(--accent-text)] whitespace-nowrap">
                  {buildIstintaq(totalAbjadRounded, result.opts.abjadMode, result.opts.suffix)}
                </td>
                <td className={`${numCls} px-4 py-3 text-end text-[var(--accent-text)]`}>
                  {formatInt(totalTukhiRounded, lang)}
                </td>
                <td lang="ar" dir="rtl" className="font-arabic px-4 py-3.5 text-start text-2xl leading-[1.9] text-[var(--accent-text)] whitespace-nowrap">
                  {buildIstintaq(totalTukhiRounded, result.opts.abjadMode, result.opts.suffix)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Astronomical Correspondences Table */}
      <section>
        <h2 className="font-display mb-4 text-xl font-semibold text-[var(--text-primary)]">
          {t.hdrZodiacPlanet}
        </h2>

        <div className="table-scroll overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-muted)]">
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thSource}</th>
                <th className="px-4 py-3 text-end whitespace-nowrap">{t.thRoundedTotal}</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">{t.thMod4}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thMod4El}</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">{t.thMod12}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thZodiac}</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">{t.thMod30}</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">{t.thMod7}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thPlanet}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thBukhoor}</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">{t.thMod28}</th>
                <th className="px-4 py-3 text-start whitespace-nowrap">{t.thMansion}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {[
                { label: t.cardAbjad, astro: astroAbjad },
                { label: t.cardTukhi, astro: astroTukhi },
              ].map(({ label, astro }) => (
                <tr key={label} className="transition-colors hover:bg-[var(--bg-hover)]">
                  <td className="px-4 py-3.5 font-semibold text-[var(--text-primary)] whitespace-nowrap">
                    {label}
                  </td>
                  <td className={`${numCls} px-4 py-3.5 text-end font-semibold text-[var(--accent-text)] whitespace-nowrap`}>
                    {formatInt(astro.n, lang)}
                  </td>
                  <td className={`${numCls} px-4 py-3.5 text-center text-[var(--text-secondary)]`}>
                    {fmtAstroRem(astro.rem4)}
                  </td>
                  <td className="px-4 py-3.5 text-start whitespace-nowrap">
                    {astro.mod4El ? (
                      <ElementLabel element={astro.mod4El} label={astro.mod4Label} />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className={`${numCls} px-4 py-3.5 text-center text-[var(--text-secondary)]`}>
                    {fmtAstroRem(astro.rem12)}
                  </td>
                  <td className="px-4 py-3.5 text-start whitespace-nowrap">
                    {astro.zodiacEl ? (
                      <ElementLabel element={astro.zodiacEl} label={astro.zodiac} />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className={`${numCls} px-4 py-3.5 text-center font-medium text-[var(--text-primary)] whitespace-nowrap`}>
                    {typeof astro.rem30 === 'number' ? `${formatInt(astro.rem30, lang)}°` : '—'}
                  </td>
                  <td className={`${numCls} px-4 py-3.5 text-center text-[var(--text-secondary)]`}>
                    {fmtAstroRem(astro.rem7)}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[var(--text-primary)] whitespace-nowrap">
                    {astro.planet}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-secondary)] whitespace-nowrap">
                    {astro.bukhoor}
                  </td>
                  <td className={`${numCls} px-4 py-3.5 text-center text-[var(--text-secondary)]`}>
                    {fmtAstroRem(astro.rem28)}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-primary)] whitespace-nowrap">
                    {astro.mansion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Reference Notes: Clean Two-Column Hairline Split (No thick left borders) */}
      <section
        className={`grid gap-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 ${
          isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        <div className="space-y-3">
          <div className="space-y-2">
            {ELEMENTS.map((el) => (
              <div key={el} className="flex items-baseline justify-between gap-4 text-sm">
                <ElementLabel element={el} label={t.el[el]} />
                <span lang="ar" dir="rtl" className="font-arabic text-2xl leading-[1.9] text-[var(--text-primary)]">
                  {groups[el].join('  ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`space-y-2.5 ${
            isMobile
              ? 'border-t border-[var(--border-hairline)] pt-5'
              : 'md:border-s md:border-[var(--border-hairline)] md:ps-6'
          }`}
        >
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.bukhoorTitle}</h3>
          <div className="divide-y divide-[var(--border-hairline)]">
            {PLANET_KEYS_CLASSICAL.map((pk) => (
              <div key={pk} className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 text-xs">
                <span className="font-semibold text-[var(--text-primary)]">{t.planets[pk]}</span>
                <span className="text-[var(--text-secondary)]">{t.bukhoor[pk]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
