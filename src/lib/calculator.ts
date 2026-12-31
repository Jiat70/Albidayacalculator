import { ElementKey, I18N, Lang, PlanetKey } from './i18n';

export type AbjadMode = 'mashriqi' | 'maghribi';
export type DirectionMode = 'tard' | 'aks';
export type VowelsMode = 'include' | 'ignore';
export type ShaddahMode = 'ignore' | 'same_pos' | 'extra_pos';
export type TaMarbutaMode = 'ha' | 'ta' | 'rank0' | 'half_ht';
export type HamzaMode = 'alif' | 'mim' | 'jim' | 'ignore';
export type SeatedHamzaMode = 'carrier' | 'sound';
export type SuffixMode = 'ائيل' | 'طيش';
export type PlanetOrderMode = 'classical' | 'weekday';
export type WafqSizeMode = '4x4' | '3x3' | 'both';

export interface CalcOptions {
  abjadMode: AbjadMode;
  dirMode: DirectionMode;
  vowels: VowelsMode;
  shaddah: ShaddahMode;
  taMarbuta: TaMarbutaMode;
  hamza: HamzaMode;
  seatedHamza: SeatedHamzaMode;
  suffix: SuffixMode;
  planetOrder: PlanetOrderMode;
}

export const ELEMENTS: ElementKey[] = ['Fire', 'Earth', 'Air', 'Water'];

export const ELEMENT_CSS_VAR: Record<ElementKey, string> = {
  Fire: 'var(--el-fire)',
  Earth: 'var(--el-earth)',
  Air: 'var(--el-air)',
  Water: 'var(--el-water)',
};

export const ELEMENT_SOFT_VAR: Record<ElementKey, string> = {
  Fire: 'var(--el-fire-soft)',
  Earth: 'var(--el-earth-soft)',
  Air: 'var(--el-air-soft)',
  Water: 'var(--el-water-soft)',
};

export const ELEMENT_GLYPH: Record<ElementKey, string> = {
  Fire: '△',
  Earth: '▽',
  Air: '◇',
  Water: '○',
};

export const ABJAD_ORDER: Record<AbjadMode, Array<[string, number]>> = {
  mashriqi: [
    ['ا', 1], ['ب', 2], ['ج', 3], ['د', 4], ['ه', 5], ['و', 6], ['ز', 7], ['ح', 8],
    ['ط', 9], ['ي', 10], ['ك', 20], ['ل', 30], ['م', 40], ['ن', 50], ['س', 60], ['ع', 70],
    ['ف', 80], ['ص', 90], ['ق', 100], ['ر', 200], ['ش', 300], ['ت', 400], ['ث', 500], ['خ', 600],
    ['ذ', 700], ['ض', 800], ['ظ', 900], ['غ', 1000],
  ],
  maghribi: [
    ['ا', 1], ['ب', 2], ['ج', 3], ['د', 4], ['ه', 5], ['و', 6], ['ز', 7], ['ح', 8],
    ['ط', 9], ['ي', 10], ['ك', 20], ['ل', 30], ['م', 40], ['ن', 50], ['ص', 60], ['ع', 70],
    ['ف', 80], ['ض', 90], ['ق', 100], ['ر', 200], ['س', 300], ['ت', 400], ['ث', 500], ['خ', 600],
    ['ذ', 700], ['ظ', 800], ['غ', 900], ['ش', 1000],
  ],
};

export const ZODIAC_ELEMENTS: ElementKey[] = [
  'Fire', 'Earth', 'Air', 'Water',
  'Fire', 'Earth', 'Air', 'Water',
  'Fire', 'Earth', 'Air', 'Water',
];

export const PLANET_KEYS_CLASSICAL: PlanetKey[] = ['saturn', 'jupiter', 'mars', 'sun', 'venus', 'mercury', 'moon'];
export const PLANET_KEYS_WEEKDAY: PlanetKey[] = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'];

export const RANKS: Record<number, string[]> = {
  1: ['غ', 'ق', 'ي', 'ا'],
  2: ['ر', 'ك', 'ب'],
  3: ['ش', 'ل', 'ج'],
  4: ['ت', 'م', 'د'],
  5: ['ث', 'ن', 'ه'],
  6: ['خ', 'س', 'و'],
  7: ['ذ', 'ع', 'ز'],
  8: ['ض', 'ف', 'ح'],
  9: ['ظ', 'ص', 'ط'],
};

const LETTER_RANK_MAP: Record<string, { rank: number; mult: number }> = {};
for (const [rStr, cols] of Object.entries(RANKS)) {
  const rank = Number(rStr);
  cols.forEach((ch, idx) => {
    LETTER_RANK_MAP[ch] = { rank, mult: idx + 1 };
  });
}

export const AZLAN: number[][] = [
  [8, 11, 14, 1],
  [13, 2, 7, 12],
  [3, 16, 9, 6],
  [10, 5, 4, 15],
];

export const MUTHALLATH: number[][] = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

export const VOWEL_MARKS: Record<string, { display: string; label: string }> = {
  '\u064E': { display: 'ـَ', label: 'ـَ' },
  '\u0650': { display: 'ـِ', label: 'ـِ' },
  '\u064F': { display: 'ـُ', label: 'ـُ' },
  '\u064B': { display: 'ـً', label: 'ـً' },
  '\u064D': { display: 'ـٍ', label: 'ـٍ' },
  '\u064C': { display: 'ـٌ', label: 'ـٌ' },
};

const COMBINING_RE = /[\u064B-\u065F\u0670\u0640]/;

export const KB_LETTERS = [
  'ا', 'أ', 'إ', 'آ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض',
  'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي', 'ى', 'ة', 'ء', 'ؤ', 'ئ',
];

export const KB_MARKS = ['\u064E', '\u0650', '\u064F', '\u064B', '\u064D', '\u064C', '\u0651', '\u0652', '\u0670'];

export const PRESET_PHRASES = [
  'بسم الله الرحمن الرحيم',
  'الحمد لله رب العالمين',
  'قل هو الله أحد',
  'البداية والنهاية',
  'لا إله إلا الله',
];

const HARAKAT_PHRASES: Array<[string, string]> = [
  ['بسم الله الرحمن الرحيم', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'],
  ['البداية والنهاية', 'الْبِدَايَةُ وَالنِّهَايَةُ'],
  ['قل هو الله أحد', 'قُلْ هُوَ اللَّهُ أَحَدٌ'],
  ['الحمد لله رب العالمين', 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'],
  ['لا إله إلا الله', 'لَا إِلَهَ إِلَّا اللَّهُ'],
];

const HARAKAT_WORDS: Record<string, string> = {
  'بسم': 'بِسْمِ',
  'الله': 'اللَّهِ',
  'لله': 'لِلَّهِ',
  'الرحمن': 'الرَّحْمَٰنِ',
  'الرحيم': 'الرَّحِيمِ',
  'البداية': 'الْبِدَايَةُ',
  'والنهاية': 'وَالنِّهَايَةُ',
  'قل': 'قُلْ',
  'هو': 'هُوَ',
  'أحد': 'أَحَدٌ',
  'محمد': 'مُحَمَّدٌ',
  'أحمد': 'أَحْمَدُ',
  'الحمد': 'الْحَمْدُ',
  'رب': 'رَبِّ',
  'العالمين': 'الْعَالَمِينَ',
  'خل': 'خَلٌّ',
};

export function applyHarakat(raw: string): string {
  let text = raw.trim();
  if (!text) return 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
  for (const [plain, voweled] of HARAKAT_PHRASES) {
    if (text.includes(plain)) text = text.split(plain).join(voweled);
  }
  return text.split(/\s+/).map((w) => HARAKAT_WORDS[w] || w).join(' ');
}

export function hasShaddahOrMaddah(raw: string): boolean {
  return /[\u0651\u0622]/.test(raw);
}

interface AbjadEntry {
  value: number;
  element: ElementKey;
}

export function getAbjadInfo(mode: AbjadMode): Record<string, AbjadEntry> {
  const map: Record<string, AbjadEntry> = {};
  ABJAD_ORDER[mode].forEach(([ch, val], idx) => {
    map[ch] = { value: val, element: ELEMENTS[idx % 4] };
  });
  return map;
}

export function getRankBaseValue(rank: number, row: number): number {
  const base = rank === 0 ? 0 : 10 - rank;
  const sq = Math.floor((row - 1) / 16);
  const posInSq = ((row - 1) % 16) + 1;
  const blk = Math.floor((posInSq - 1) / 4);
  const posInBlk = (posInSq - 1) % 4;
  if (sq === 0 && blk === 0) return base + 9 * posInBlk;
  const anchors = [4 * base + 54, 32 * base + 450, 48 * base + 630, 64 * base + 810];
  return anchors[sq] * (blk + 1) + 9 * (posInBlk - blk);
}

export function getVowelValue(mark: string, row: number, cycle: number): number {
  const aVal = getRankBaseValue(1, row) * 4 * cycle;
  const yVal = getRankBaseValue(1, row) * 3 * cycle;
  const wVal = getRankBaseValue(6, row) * 3 * cycle;
  const nVal = getRankBaseValue(5, row) * 2 * cycle;
  if (mark === '\u064E') return aVal / 2;
  if (mark === '\u0650') return yVal / 2;
  if (mark === '\u064F') return wVal / 2;
  if (mark === '\u064B') return (aVal + nVal) / 2;
  if (mark === '\u064D') return (yVal + nVal) / 2;
  if (mark === '\u064C') return (wVal + nVal) / 2;
  return 0;
}

interface ResolvedChar {
  mapped: string;
  rawBase: string;
  rule: string;
  element: ElementKey | 'FireEarth';
  abjad: number;
  type: 'letter' | 'ta_rank0' | 'ta_half_ht';
  isTaMarbuta?: boolean;
}

interface ParsedUnit extends ResolvedChar {
  display: string;
  shaddahMult: number;
  vowels: string[];
}

function resolveBaseChar(ch: string, opts: CalcOptions, abjadMap: Record<string, AbjadEntry>): ResolvedChar | null {
  if ('أإآٱ'.includes(ch)) {
    const info = abjadMap['ا'];
    return { mapped: 'ا', rawBase: ch, rule: 'R1×4', element: info.element, abjad: info.value, type: 'letter' };
  }
  if (ch === 'ى') {
    const info = abjadMap['ي'];
    return { mapped: 'ي', rawBase: ch, rule: 'R1×3', element: info.element, abjad: info.value, type: 'letter' };
  }
  if (ch === 'ؤ') {
    const target = opts.seatedHamza === 'carrier' ? 'و' : 'ا';
    const info = abjadMap[target];
    const lr = LETTER_RANK_MAP[target];
    return { mapped: target, rawBase: 'ؤ', rule: `R${lr.rank}×${lr.mult}`, element: info.element, abjad: info.value, type: 'letter' };
  }
  if (ch === 'ئ') {
    const target = opts.seatedHamza === 'carrier' ? 'ي' : 'ا';
    const info = abjadMap[target];
    const lr = LETTER_RANK_MAP[target];
    return { mapped: target, rawBase: 'ئ', rule: `R${lr.rank}×${lr.mult}`, element: info.element, abjad: info.value, type: 'letter' };
  }
  if (ch === 'ء') {
    if (opts.hamza === 'ignore') return null;
    const target = opts.hamza === 'mim' ? 'م' : opts.hamza === 'jim' ? 'ج' : 'ا';
    const info = abjadMap[target];
    const lr = LETTER_RANK_MAP[target];
    const abjadVal = opts.hamza === 'alif' ? 1 : info.value;
    return { mapped: target, rawBase: 'ء', rule: `ء→${target}(R${lr.rank}×${lr.mult})`, element: info.element, abjad: abjadVal, type: 'letter' };
  }
  if (ch === 'ة') {
    if (opts.taMarbuta === 'ta') {
      const info = abjadMap['ت'];
      return { mapped: 'ت', rawBase: 'ة', rule: 'ة→ت(R4×1) [½F+½E]', element: 'FireEarth', abjad: info.value, type: 'letter', isTaMarbuta: true };
    }
    if (opts.taMarbuta === 'rank0') {
      const info = abjadMap['ه'];
      return { mapped: 'ة_r0', rawBase: 'ة', rule: 'Rank 0 [½F+½E]', element: 'FireEarth', abjad: info.value, type: 'ta_rank0', isTaMarbuta: true };
    }
    if (opts.taMarbuta === 'half_ht') {
      const info = abjadMap['ه'];
      return { mapped: 'ة_ht', rawBase: 'ة', rule: '(هـ+ت)÷2 [½F+½E]', element: 'FireEarth', abjad: info.value, type: 'ta_half_ht', isTaMarbuta: true };
    }
    const info = abjadMap['ه'];
    return { mapped: 'ه', rawBase: 'ة', rule: 'ة→هـ(R5×3) [½F+½E]', element: 'FireEarth', abjad: info.value, type: 'letter', isTaMarbuta: true };
  }
  if (LETTER_RANK_MAP[ch]) {
    const info = abjadMap[ch];
    const lr = LETTER_RANK_MAP[ch];
    return { mapped: ch, rawBase: ch, rule: `R${lr.rank}×${lr.mult}`, element: info.element, abjad: info.value, type: 'letter' };
  }
  return null;
}

function parseWordUnits(word: string, opts: CalcOptions, abjadMap: Record<string, AbjadEntry>): ParsedUnit[] {
  const units: ParsedUnit[] = [];
  const chars = Array.from(word);
  let i = 0;
  while (i < chars.length) {
    const ch = chars[i];
    if (COMBINING_RE.test(ch)) {
      i++;
      continue;
    }
    const marks: string[] = [];
    let j = i + 1;
    while (j < chars.length && COMBINING_RE.test(chars[j])) {
      marks.push(chars[j]);
      j++;
    }
    const resolved = resolveBaseChar(ch, opts, abjadMap);
    if (resolved) {
      const vowelList = opts.vowels === 'include' ? marks.filter((m) => VOWEL_MARKS[m]) : [];
      const hasShaddah = marks.includes('\u0651');
      const hasMaddah = ch === 'آ';
      const doubleSamePos = opts.shaddah === 'same_pos' && (hasShaddah || hasMaddah);
      const extraPos = opts.shaddah === 'extra_pos' && (hasShaddah || hasMaddah);
      const displayStr = ch + marks.join('');

      units.push({
        ...resolved,
        display: displayStr,
        shaddahMult: doubleSamePos ? 2 : 1,
        vowels: vowelList,
      });

      if (extraPos) {
        units.push({
          ...resolved,
          display: resolved.rawBase + (hasShaddah ? ' (ّ)' : ' (آ)'),
          shaddahMult: 1,
          vowels: [],
        });
      }
    }
    i = j;
  }
  return units;
}

function getUnitBase64Val(unit: ParsedUnit, rowUsed: number, cycle: number): number {
  if (unit.type === 'ta_rank0') return getRankBaseValue(0, rowUsed) * cycle;
  if (unit.type === 'ta_half_ht') {
    return ((getRankBaseValue(5, rowUsed) * 3 + getRankBaseValue(4, rowUsed)) * cycle) / 2;
  }
  const lr = LETTER_RANK_MAP[unit.mapped];
  return getRankBaseValue(lr.rank, rowUsed) * lr.mult * cycle;
}

const ARABIC_INDIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toArabicDigits(value: string): string {
  return value
    .replace(/[0-9]/g, (d) => ARABIC_INDIC_DIGITS[Number(d)])
    .replace(/(\d)\.(\d)/g, '$1٫$2')
    .replace(/([٠-٩])\.([٠-٩])/g, '$1٫$2');
}

export function toWesternDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (d) => String(ARABIC_INDIC_DIGITS.indexOf(d)))
    .replace(/٫/g, '.');
}

export function formatNum(n: number, lang?: Lang): string {
  if (lang === 'ar') {
    const raw = Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, '');
    return toArabicDigits(raw);
  }
  return Number.isInteger(n)
    ? n.toLocaleString()
    : n.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function formatInt(n: number, lang?: Lang): string {
  const rounded = Math.round(n);
  if (lang === 'ar') {
    return toArabicDigits(String(rounded));
  }
  return rounded.toLocaleString();
}

export function formatTextNums(value: string, lang?: Lang): string {
  return lang === 'ar' ? toArabicDigits(value) : value;
}

export function formatBreakdown(text: string, lang: Lang): string {
  if (lang === 'ar') {
    return toArabicDigits(
      text
        .replace(/Rank 0/g, 'المرتبة 0')
        .replace(/\[½F\+½E\]/g, '[½ن+½ت]')
        .replace(/\bR(\d+)/g, 'م$1'),
    );
  }
  if (lang === 'ha') {
    return text
      .replace(/Rank 0/g, 'Daraja 0')
      .replace(/\[½F\+½E\]/g, '[½W+½Ƙ]')
      .replace(/\bR(\d+)/g, 'D$1');
  }
  if (lang === 'fr') {
    return text
      .replace(/Rank 0/g, 'Rang 0')
      .replace(/\[½F\+½E\]/g, '[½F+½T]');
  }
  return text;
}

export function digitalRoot(n: number): number {
  const v = Math.floor(n);
  return v <= 0 ? 0 : ((v - 1) % 9) + 1;
}

export function mod4ElementKey(n: number): ElementKey | null {
  const v = Math.floor(n);
  if (v <= 0) return null;
  const r = v % 4;
  return r === 1 ? 'Fire' : r === 2 ? 'Earth' : r === 3 ? 'Air' : 'Water';
}

export function mod4Element(n: number, lang: Lang): string {
  const k = mod4ElementKey(n);
  return k ? I18N[lang].el[k] : '—';
}

export interface Mod4Result {
  rem4: number | '—';
  element: ElementKey | null;
  label: string;
}

export function getMod4(num: number, lang: Lang): Mod4Result {
  const n = Math.round(num);
  if (!n || n <= 0) {
    return { rem4: '—', element: null, label: '—' };
  }
  const rem4 = n % 4 === 0 ? 4 : n % 4;
  const element: ElementKey =
    rem4 === 1 ? 'Fire' : rem4 === 2 ? 'Earth' : rem4 === 3 ? 'Air' : 'Water';
  return { rem4, element, label: I18N[lang].el[element] };
}

export interface AstroData {
  n: number;
  rem4: number | '—';
  mod4El: ElementKey | null;
  mod4Label: string;
  rem12: number | '—';
  zodiac: string;
  zodiacEl: ElementKey | null;
  rem30: number | '—';
  rem7: number | '—';
  planet: string;
  planetKey: PlanetKey | null;
  bukhoor: string;
  rem28: number | '—';
  mansion: string;
}

export function getAstroData(num: number, planetOrderMode: PlanetOrderMode, lang: Lang): AstroData {
  const t = I18N[lang];
  const n = Math.round(num);
  if (!n || n <= 0) {
    return {
      n: 0, rem4: '—', mod4El: null, mod4Label: '—',
      rem12: '—', zodiac: '—', zodiacEl: null,
      rem30: '—', rem7: '—', planet: '—', planetKey: null,
      bukhoor: '—', rem28: '—', mansion: '—',
    };
  }
  const mod4 = getMod4(n, lang);
  const rem12 = n % 12 === 0 ? 12 : n % 12;
  const rem30 = n % 30 === 0 ? 30 : n % 30;
  const rem7 = n % 7 === 0 ? 7 : n % 7;
  const rem28 = n % 28 === 0 ? 28 : n % 28;
  const planetKeys = planetOrderMode === 'weekday' ? PLANET_KEYS_WEEKDAY : PLANET_KEYS_CLASSICAL;
  const planetKey = planetKeys[rem7 - 1];
  return {
    n,
    rem4: mod4.rem4,
    mod4El: mod4.element,
    mod4Label: mod4.label,
    rem12,
    zodiac: t.zodiac[rem12 - 1],
    zodiacEl: ZODIAC_ELEMENTS[rem12 - 1],
    rem30,
    rem7,
    planet: t.planets[planetKey],
    planetKey,
    bukhoor: t.bukhoor[planetKey],
    rem28,
    mansion: t.mansions[rem28 - 1],
  };
}

export function buildIstintaq(num: number, mode: AbjadMode, suffix: string): string {
  if (!num || num <= 0) return '—';
  const hasHalf = !Number.isInteger(num);
  const intPart = Math.floor(num);
  if (intPart === 0) return hasHalf ? 'نصف' : '—';
  const map: Record<number, string> = {};
  ABJAD_ORDER[mode].forEach(([ch, val]) => {
    map[val] = ch;
  });
  function threeDigits(n: number, descending: boolean): string {
    const u = n % 10;
    const tVal = (Math.floor(n / 10) % 10) * 10;
    const h = Math.floor(n / 100) * 100;
    const parts: string[] = [];
    if (u && map[u]) parts.push(map[u]);
    if (tVal && map[tVal]) parts.push(map[tVal]);
    if (h && map[h]) parts.push(map[h]);
    return descending ? parts.reverse().join('') : parts.join('');
  }
  function numberToLettersAscending(n: number): string {
    if (n <= 0) return '';
    const thousands = Math.floor(n / 1000);
    const rem = n % 1000;
    let out = threeDigits(rem, false);
    if (thousands > 0) {
      out += (thousands === 1 ? '' : threeDigits(thousands, true)) + (map[1000] || '');
    }
    return out;
  }
  function numberToLettersDescending(n: number): string {
    if (n <= 0) return '';
    const thousands = Math.floor(n / 1000);
    const rem = n % 1000;
    let out = '';
    if (thousands > 0) {
      out += (thousands === 1 ? '' : numberToLettersDescending(thousands)) + (map[1000] || '');
    }
    out += threeDigits(rem, true);
    return out;
  }
  const letters =
    suffix === 'طيش'
      ? numberToLettersAscending(intPart)
      : numberToLettersDescending(intPart);
  return letters + suffix + (hasHalf ? ' (+½)' : '');
}

export interface LetterRow {
  pos: number;
  wordIdx: number;
  cycle: number;
  rowUsed: number;
  display: string;
  breakdown: string;
  element: ElementKey | 'FireEarth';
  isTaMarbuta: boolean;
  abjadVal: number;
  tukhiVal: number;
}

export interface WordRow {
  idx: number;
  word: string;
  count: number;
  abjad: number;
  tukhi: number;
}

export interface ElementSummary {
  letters: string[];
  count: number;
  abjad: number;
  tukhi: number;
}

export interface CalculationResult {
  raw: string;
  globalPos: number;
  maxCycle: number;
  totalAbjad: number;
  totalTukhi: number;
  wordRows: WordRow[];
  letterRows: LetterRow[];
  elementData: Record<ElementKey, ElementSummary>;
  opts: CalcOptions;
}

export function calculate(raw: string, opts: CalcOptions): CalculationResult {
  const abjadMap = getAbjadInfo(opts.abjadMode);
  const wordsRaw = raw.trim().split(/\s+/).filter(Boolean);

  const letterRows: LetterRow[] = [];
  const wordRows: WordRow[] = [];
  const elementData: Record<ElementKey, ElementSummary> = {
    Fire: { letters: [], count: 0, abjad: 0, tukhi: 0 },
    Earth: { letters: [], count: 0, abjad: 0, tukhi: 0 },
    Air: { letters: [], count: 0, abjad: 0, tukhi: 0 },
    Water: { letters: [], count: 0, abjad: 0, tukhi: 0 },
  };

  let globalPos = 0;
  let totalAbjad = 0;
  let totalTukhi = 0;

  wordsRaw.forEach((word) => {
    const units = parseWordUnits(word, opts, abjadMap);
    if (!units.length) return;
    let wAbjad = 0;
    let wTukhi = 0;
    const wordIdx = wordRows.length + 1;

    units.forEach((u) => {
      globalPos++;
      const cycle = Math.floor((globalPos - 1) / 64) + 1;
      const posInCycle = ((globalPos - 1) % 64) + 1;
      const rowUsed = opts.dirMode === 'tard' ? posInCycle : 65 - posInCycle;

      const baseLetterVal = getUnitBase64Val(u, rowUsed, cycle) * u.shaddahMult;
      let vowelValSum = 0;
      const vowelParts: string[] = [];
      u.vowels.forEach((m) => {
        const mv = getVowelValue(m, rowUsed, cycle);
        vowelValSum += mv;
        vowelParts.push(`${VOWEL_MARKS[m].label}:+${formatNum(mv)}`);
      });

      const unitTukhiTotal = baseLetterVal + vowelValSum;
      const unitAbjadTotal = u.abjad * u.shaddahMult;

      const breakdownText = [
        `${u.rule}${u.shaddahMult === 2 ? '×2' : ''}=${formatNum(baseLetterVal)}`,
        ...vowelParts,
      ].join(' | ');

      wAbjad += unitAbjadTotal;
      wTukhi += unitTukhiTotal;
      totalAbjad += unitAbjadTotal;
      totalTukhi += unitTukhiTotal;

      if (u.isTaMarbuta) {
        const halfAbjad = unitAbjadTotal / 2;
        const halfTukhi = unitTukhiTotal / 2;
        elementData.Fire.letters.push(`${u.display} (½)`);
        elementData.Fire.count += 0.5;
        elementData.Fire.abjad += halfAbjad;
        elementData.Fire.tukhi += halfTukhi;

        elementData.Earth.letters.push(`${u.display} (½)`);
        elementData.Earth.count += 0.5;
        elementData.Earth.abjad += halfAbjad;
        elementData.Earth.tukhi += halfTukhi;
      } else {
        const elKey = u.element as ElementKey;
        elementData[elKey].letters.push(u.display);
        elementData[elKey].count += 1;
        elementData[elKey].abjad += unitAbjadTotal;
        elementData[elKey].tukhi += unitTukhiTotal;
      }

      letterRows.push({
        pos: globalPos,
        wordIdx,
        cycle,
        rowUsed,
        display: u.display,
        breakdown: breakdownText,
        element: u.element,
        isTaMarbuta: !!u.isTaMarbuta,
        abjadVal: unitAbjadTotal,
        tukhiVal: unitTukhiTotal,
      });
    });

    wordRows.push({ idx: wordIdx, word, count: units.length, abjad: wAbjad, tukhi: wTukhi });
  });

  const maxCycle = globalPos === 0 ? 1 : Math.floor((globalPos - 1) / 64) + 1;
  return { raw, globalPos, maxCycle, totalAbjad, totalTukhi, wordRows, letterRows, elementData, opts };
}

export interface WafqCell {
  house: number;
  val: number;
  hasJabr: boolean;
}

export interface WafqData {
  type: '3x3' | '4x4';
  target: number;
  miftah: number;
  mighlaq: number;
  rem: number;
  jabrHouse: number | null;
  grid: WafqCell[][];
}

export function buildAzlanWafq(rawTarget: number): WafqData {
  const target = Math.round(rawTarget);
  const diff = target - 30;
  const rem = ((diff % 4) + 4) % 4;
  const miftah = (diff - rem) / 4;
  const jabrHouse = rem === 0 ? null : 17 - 4 * rem;
  const grid = AZLAN.map((row) =>
    row.map((house) => {
      const hasJabr = jabrHouse !== null && house >= jabrHouse;
      return { house, val: miftah + (house - 1) + (hasJabr ? 1 : 0), hasJabr };
    }),
  );
  const mighlaq = miftah + 15 + (jabrHouse !== null ? 1 : 0);
  return { type: '4x4', target, miftah, mighlaq, rem, jabrHouse, grid };
}

export function buildMuthallathWafq(rawTarget: number): WafqData {
  const target = Math.round(rawTarget);
  const diff = target - 12;
  const rem = ((diff % 3) + 3) % 3;
  const miftah = (diff - rem) / 3;
  const jabrHouse = rem === 0 ? null : rem === 1 ? 7 : 4;
  const grid = MUTHALLATH.map((row) =>
    row.map((house) => {
      const hasJabr = jabrHouse !== null && house >= jabrHouse;
      return { house, val: miftah + (house - 1) + (hasJabr ? 1 : 0), hasJabr };
    }),
  );
  const mighlaq = miftah + 8 + (jabrHouse !== null ? 1 : 0);
  return { type: '3x3', target, miftah, mighlaq, rem, jabrHouse, grid };
}

export function buildSummaryText(result: CalculationResult, lang: Lang): string {
  const t = I18N[lang];
  const rTotalAbjad = Math.round(result.totalAbjad);
  const rTotalTukhi = Math.round(result.totalTukhi);
  const astroAbjad = getAstroData(rTotalAbjad, result.opts.planetOrder, lang);
  const astroTukhi = getAstroData(rTotalTukhi, result.opts.planetOrder, lang);

  return [
    t.title,
    `Text: ${result.raw}`,
    `${t.cardLetters}: ${result.globalPos}`,
    `${t.cardAbjad}: ${rTotalAbjad.toLocaleString()} (${buildIstintaq(rTotalAbjad, result.opts.abjadMode, result.opts.suffix)}) | Mod 12=${astroAbjad.rem12} (${astroAbjad.zodiac}) | Mod 30=${astroAbjad.rem30}° | Mod 7=${astroAbjad.rem7} (${astroAbjad.planet} — ${astroAbjad.bukhoor}) | Mod 28=${astroAbjad.rem28} (${astroAbjad.mansion})`,
    `${t.cardTukhi}: ${rTotalTukhi.toLocaleString()} (${buildIstintaq(rTotalTukhi, result.opts.abjadMode, result.opts.suffix)}) | Mod 12=${astroTukhi.rem12} (${astroTukhi.zodiac}) | Mod 30=${astroTukhi.rem30}° | Mod 7=${astroTukhi.rem7} (${astroTukhi.planet} — ${astroTukhi.bukhoor}) | Mod 28=${astroTukhi.rem28} (${astroTukhi.mansion})`,
    '---',
    ...ELEMENTS.map(
      (el) =>
        `${t.el[el]}: [${result.elementData[el].letters.join(' ')}] | Abjad=${Math.round(result.elementData[el].abjad).toLocaleString()} | 64-Row=${Math.round(result.elementData[el].tukhi).toLocaleString()}`,
    ),
  ].join('\n');
}

export function buildCSV(result: CalculationResult, lang: Lang): string {
  const t = I18N[lang];
  const header = ['Pos', 'Cycle', 'Row', 'Letter', 'Breakdown', 'Element', 'Standard_Abjad', 'AlTukhi_64Row'];
  const rows = result.letterRows.map((r) => {
    const elText = r.isTaMarbuta ? `${t.el.Fire} (½) + ${t.el.Earth} (½)` : t.el[r.element as ElementKey];
    return [r.pos, r.cycle, r.rowUsed, r.display, `"${r.breakdown}"`, elText, r.abjadVal, r.tukhiVal].join(',');
  });
  return '\uFEFF' + [header.join(','), ...rows].join('\n');
}

export interface HistoryItem {
  id: string;
  date: string;
  text: string;
  abjad: number;
  tukhi: number;
}
