import { forwardRef } from 'react';
import {
  buildAzlanWafq,
  buildIstintaq,
  buildMuthallathWafq,
  CalculationResult,
  ELEMENTS,
  formatInt,
  formatNum,
  formatTextNums,
  getAstroData,
  WafqData,
} from '../lib/calculator';
import { Lang, Translations } from '../lib/i18n';

interface PrintReportProps {
  result: CalculationResult;
  lang: Lang;
  t: Translations;
}

function getDateLocale(lang: Lang): string {
  if (lang === 'ar') return 'ar-EG-u-nu-arab';
  if (lang === 'fr') return 'fr-FR';
  if (lang === 'ha') return 'ha-NG';
  return 'en-US';
}

function PrintWafqBox({
  title,
  wafq,
  lang,
  t,
}: {
  title: string;
  wafq: WafqData;
  lang: Lang;
  t: Translations;
}) {
  const isAr = lang === 'ar';
  return (
    <div className="print-section" style={{ marginBottom: 0 }}>
      <h4
        className={isAr ? 'font-arabic' : undefined}
        style={{
          margin: '0 0 8px',
          fontSize: isAr ? '11.5pt' : '9.5pt',
          fontWeight: 700,
          lineHeight: isAr ? 1.9 : 1.5,
          color: '#000000',
        }}
      >
        {title} ({formatInt(wafq.target, lang)}) — {t.wafqMiftah}: {formatInt(wafq.miftah, lang)}
      </h4>
      <table className="print-table">
        <tbody>
          {wafq.grid.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell) => (
                <td
                  key={cell.house}
                  className={isAr ? 'font-arabic print-arabic-num' : undefined}
                  style={{
                    fontWeight: cell.hasJabr ? 700 : isAr ? 600 : 500,
                    fontSize: isAr ? '14pt' : '10.5pt',
                    lineHeight: isAr ? 1.7 : 1.4,
                    padding: isAr ? '6px 6px' : '5px 6px',
                    color: '#000000',
                    background: cell.hasJabr ? '#f2f2f2' : '#ffffff',
                  }}
                >
                  {formatInt(cell.val, lang)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const PrintReport = forwardRef<HTMLDivElement, PrintReportProps>(
  function PrintReport({ result, lang, t }, ref) {
    const isAr = lang === 'ar';
    const totalAbjadRounded = Math.round(result.totalAbjad);
    const totalTukhiRounded = Math.round(result.totalTukhi);
    const astroAbjad = getAstroData(totalAbjadRounded, result.opts.planetOrder, lang);
    const astroTukhi = getAstroData(totalTukhiRounded, result.opts.planetOrder, lang);

    const w4Abjad = buildAzlanWafq(totalAbjadRounded);
    const w4Tukhi = buildAzlanWafq(totalTukhiRounded);
    const w3Abjad = buildMuthallathWafq(totalAbjadRounded);
    const w3Tukhi = buildMuthallathWafq(totalTukhiRounded);

    const abjadLabel =
      result.opts.abjadMode === 'mashriqi' ? t.abjadMashriqiShort : t.abjadMaghribiShort;
    const dirLabel = result.opts.dirMode === 'tard' ? t.dirTardShort : t.dirAksShort;
    const vowelsLabel =
      result.opts.vowels === 'include' ? t.optIncludeShort : t.optIgnoreShort;
    const dateStr = formatTextNums(new Date().toLocaleString(getDateLocale(lang)), lang);
    const fmtAstroRem = (v: number | '—') =>
      typeof v === 'number' ? formatInt(v, lang) : '—';

    return (
      <div
        ref={ref}
        className={`print-only ${isAr ? 'print-lang-ar' : ''}`}
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div
          data-pdf-block
          style={{
            borderBottom: '2px solid #000000',
            paddingBottom: '12px',
            marginBottom: '14px',
            textAlign: 'center',
          }}
        >
          <h2
            lang="ar"
            dir="rtl"
            className="font-arabic"
            style={{
              margin: 0,
              fontSize: '18pt',
              fontWeight: 700,
              lineHeight: 2.15,
              textAlign: 'center',
              color: '#000000',
            }}
          >
            {t.title}
          </h2>
          <div
            className={isAr ? 'font-arabic' : undefined}
            style={{
              fontSize: isAr ? '10.5pt' : '9pt',
              lineHeight: isAr ? 1.9 : 1.4,
              color: '#222222',
              marginTop: '4px',
              marginBottom: '8px',
            }}
          >
            {dateStr} · {abjadLabel} · {dirLabel} · {t.lblHarakatShort}: {vowelsLabel}
          </div>
          <div
            lang="ar"
            dir="rtl"
            className="font-arabic"
            style={{
              fontSize: '21pt',
              fontWeight: 600,
              lineHeight: 2.25,
              direction: 'rtl',
              textAlign: 'center',
              padding: '6px 10px',
              background: '#fafafa',
              border: '1px solid #999999',
              borderRadius: '3px',
              color: '#000000',
            }}
          >
            {result.raw}
          </div>
        </div>

        <div
          data-pdf-block
          className={`print-section ${isAr ? 'font-arabic' : ''}`}
          style={{
            fontSize: isAr ? '12pt' : '9.5pt',
            lineHeight: isAr ? 2.1 : 1.6,
            color: '#000000',
          }}
        >
          <strong>{t.cardLetters}:</strong>{' '}
          <span>{formatInt(result.globalPos, lang)}</span> &nbsp;|&nbsp;{' '}
          <strong>{t.cardAbjad}:</strong>{' '}
          <span>{formatNum(result.totalAbjad, lang)}</span> (
          <span
            className="font-arabic print-arabic-inline"
            lang="ar"
            dir="rtl"
            style={{ fontSize: '14pt', fontWeight: 600, lineHeight: 2 }}
          >
            {buildIstintaq(totalAbjadRounded, result.opts.abjadMode, result.opts.suffix)}
          </span>
          ) &nbsp;|&nbsp; <strong>{t.cardTukhi}:</strong>{' '}
          <span>{formatNum(result.totalTukhi, lang)}</span> (
          <span
            className="font-arabic print-arabic-inline"
            lang="ar"
            dir="rtl"
            style={{ fontSize: '14pt', fontWeight: 600, lineHeight: 2 }}
          >
            {buildIstintaq(totalTukhiRounded, result.opts.abjadMode, result.opts.suffix)}
          </span>
          )
        </div>

        <div data-pdf-block className="print-section">
          <strong
            className={isAr ? 'font-arabic' : undefined}
            style={{ fontSize: isAr ? '12.5pt' : '10pt', lineHeight: isAr ? 1.9 : 1.4 }}
          >
            {t.hdrElements}
          </strong>
          <table className="print-table">
            <thead>
              <tr>
                <th>{t.thElement}</th>
                <th>{t.thExtracted}</th>
                <th>{t.thCount}</th>
                <th>{t.thAbjad}</th>
                <th>{t.thIstAbjad}</th>
                <th>{t.thTukhi}</th>
                <th>{t.thIstTukhi}</th>
              </tr>
            </thead>
            <tbody>
              {ELEMENTS.map((el) => {
                const d = result.elementData[el];
                const rAbjad = Math.round(d.abjad);
                const rTukhi = Math.round(d.tukhi);
                return (
                  <tr key={el}>
                    <td className={isAr ? 'font-arabic' : undefined}>{t.el[el]}</td>
                    <td
                      className="font-arabic print-arabic-cell"
                      lang="ar"
                      dir="rtl"
                      style={{
                        fontSize: '14.5pt',
                        lineHeight: 2.2,
                        fontWeight: 600,
                        padding: '7px 8px',
                      }}
                    >
                      {d.letters.join('  ') || '—'}
                    </td>
                    <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                      {formatNum(d.count, lang)}
                    </td>
                    <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                      {formatInt(rAbjad, lang)}
                    </td>
                    <td
                      className="font-arabic print-arabic-cell"
                      lang="ar"
                      dir="rtl"
                      style={{
                        fontSize: '13.5pt',
                        lineHeight: 2.05,
                        fontWeight: 600,
                        padding: '6px 8px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {buildIstintaq(rAbjad, result.opts.abjadMode, result.opts.suffix)}
                    </td>
                    <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                      {formatInt(rTukhi, lang)}
                    </td>
                    <td
                      className="font-arabic print-arabic-cell"
                      lang="ar"
                      dir="rtl"
                      style={{
                        fontSize: '13.5pt',
                        lineHeight: 2.05,
                        fontWeight: 600,
                        padding: '6px 8px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {buildIstintaq(rTukhi, result.opts.abjadMode, result.opts.suffix)}
                    </td>
                  </tr>
                );
              })}
              <tr style={{ fontWeight: 700, background: '#f2f2f2' }}>
                <td className={isAr ? 'font-arabic' : undefined}>{t.totalLabel}</td>
                <td>—</td>
                <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                  {formatNum(result.globalPos, lang)}
                </td>
                <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                  {formatInt(totalAbjadRounded, lang)}
                </td>
                <td
                  className="font-arabic print-arabic-cell"
                  lang="ar"
                  dir="rtl"
                  style={{
                    fontSize: '13.5pt',
                    lineHeight: 2.05,
                    fontWeight: 700,
                    padding: '6px 8px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {buildIstintaq(totalAbjadRounded, result.opts.abjadMode, result.opts.suffix)}
                </td>
                <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                  {formatInt(totalTukhiRounded, lang)}
                </td>
                <td
                  className="font-arabic print-arabic-cell"
                  lang="ar"
                  dir="rtl"
                  style={{
                    fontSize: '13.5pt',
                    lineHeight: 2.05,
                    fontWeight: 700,
                    padding: '6px 8px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {buildIstintaq(totalTukhiRounded, result.opts.abjadMode, result.opts.suffix)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div data-pdf-block className="print-section">
          <strong
            className={isAr ? 'font-arabic' : undefined}
            style={{ fontSize: isAr ? '12.5pt' : '10pt', lineHeight: isAr ? 1.9 : 1.4 }}
          >
            {t.hdrZodiacPlanet}
          </strong>
          <table className="print-table">
            <thead>
              <tr>
                <th>{t.thSource}</th>
                <th>{t.thRoundedTotal}</th>
                <th>{t.thMod4}</th>
                <th>{t.thMod4El}</th>
                <th>{t.thMod12}</th>
                <th>{t.thZodiac}</th>
                <th>{t.thMod30}</th>
                <th>{t.thMod7}</th>
                <th>{t.thPlanet}</th>
                <th>{t.thBukhoor}</th>
                <th>{t.thMod28}</th>
                <th>{t.thMansion}</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: t.cardAbjad, astro: astroAbjad },
                { label: t.cardTukhi, astro: astroTukhi },
              ].map(({ label, astro }) => (
                <tr key={label}>
                  <td className={isAr ? 'font-arabic' : undefined} style={{ fontWeight: 600 }}>
                    {label}
                  </td>
                  <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                    {formatInt(astro.n, lang)}
                  </td>
                  <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                    {fmtAstroRem(astro.rem4)}
                  </td>
                  <td className={isAr ? 'font-arabic' : undefined}>{astro.mod4Label}</td>
                  <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                    {fmtAstroRem(astro.rem12)}
                  </td>
                  <td className={isAr ? 'font-arabic' : undefined}>{astro.zodiac}</td>
                  <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                    {typeof astro.rem30 === 'number' ? `${formatInt(astro.rem30, lang)}°` : '—'}
                  </td>
                  <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                    {fmtAstroRem(astro.rem7)}
                  </td>
                  <td className={isAr ? 'font-arabic' : undefined}>{astro.planet}</td>
                  <td
                    className={isAr ? 'font-arabic' : undefined}
                    style={{ fontSize: isAr ? '10.5pt' : undefined, lineHeight: isAr ? 1.85 : 1.45 }}
                  >
                    {astro.bukhoor}
                  </td>
                  <td className={isAr ? 'font-arabic print-arabic-num' : undefined}>
                    {fmtAstroRem(astro.rem28)}
                  </td>
                  <td
                    className="font-arabic"
                    lang="ar"
                    dir="rtl"
                    style={{ fontSize: isAr ? '11.5pt' : '9.5pt', lineHeight: 1.95 }}
                  >
                    {astro.mansion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div data-pdf-block className="print-wafq-grid">
          <PrintWafqBox
            title={`${isAr ? '٤×٤' : '4×4'} ${t.cardAbjad}`}
            wafq={w4Abjad}
            lang={lang}
            t={t}
          />
          <PrintWafqBox
            title={`${isAr ? '٤×٤' : '4×4'} ${t.cardTukhi}`}
            wafq={w4Tukhi}
            lang={lang}
            t={t}
          />
          <PrintWafqBox
            title={`${isAr ? '٣×٣' : '3×3'} ${t.cardAbjad}`}
            wafq={w3Abjad}
            lang={lang}
            t={t}
          />
          <PrintWafqBox
            title={`${isAr ? '٣×٣' : '3×3'} ${t.cardTukhi}`}
            wafq={w3Tukhi}
            lang={lang}
            t={t}
          />
        </div>
      </div>
    );
  },
);
