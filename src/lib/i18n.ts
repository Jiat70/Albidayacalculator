export type Lang = 'en' | 'ha' | 'ar' | 'fr';
export type ElementKey = 'Fire' | 'Earth' | 'Air' | 'Water';
export type PlanetKey = 'saturn' | 'jupiter' | 'mars' | 'sun' | 'venus' | 'mercury' | 'moon';

export interface Translations {
  title: string;
  brandShort: string;
  subtitle: string;
  btnPrint: string;
  btnKeyboard: string;
  btnPutHarakat: string;
  btnBackspace: string;
  btnClear: string;
  btnPdfReport: string;
  pdfGenerating: string;
  pdfReady: string;
  pdfError: string;
  btnSaveHistory: string;
  btnRules: string;
  lblAbjad: string;
  optMashriqi: string;
  optMaghribi: string;
  lblDirection: string;
  optTard: string;
  optAks: string;
  lblVowels: string;
  optIncludeVowels: string;
  optIgnoreVowels: string;
  lblShaddah: string;
  optIgnoreShaddah: string;
  optDoubleSamePos: string;
  optDoubleExtraPos: string;
  lblTaMarbuta: string;
  optTaHa: string;
  optTaTa: string;
  optTaRank0: string;
  optTaHalf: string;
  lblHamza: string;
  optHamzaAlif: string;
  optHamzaMim: string;
  optHamzaJim: string;
  optHamzaIgnore: string;
  lblSeatedHamza: string;
  optSeatedCarrier: string;
  optSeatedSound: string;
  tab1: string;
  tab2: string;
  tab3: string;
  tab4: string;
  tab5: string;
  navBreakdown: string;
  navElements: string;
  navAwfaq: string;
  navTables: string;
  navHistory: string;
  hdrElementBalance: string;
  hdrWordTotals: string;
  hdrTokenBreakdown: string;
  hdrElements: string;
  hdrZodiacPlanet: string;
  hdrWafq: string;
  subWafq: string;
  hdrHistory: string;
  btnClearHistory: string;
  btnConfirmClear: string;
  btnCancel: string;
  lblSuffix: string;
  lblPlanetOrder: string;
  optPlanetClassical: string;
  optPlanetWeekday: string;
  lblWafqSize: string;
  lblCustomNum: string;
  lblSelectTable: string;
  lblSelectSquare: string;
  lblFilterElement: string;
  optAllElements: string;
  thWord: string;
  thLetters: string;
  thAbjad: string;
  thTukhi: string;
  thPos: string;
  thCycle: string;
  thRow: string;
  thLetter: string;
  thRule: string;
  thElement: string;
  thExtracted: string;
  thCount: string;
  thIstAbjad: string;
  thIstTukhi: string;
  thSource: string;
  thRoundedTotal: string;
  thMod4: string;
  thMod4El: string;
  thMod12: string;
  thZodiac: string;
  thMod30: string;
  thMod7: string;
  thPlanet: string;
  thBukhoor: string;
  thMod28: string;
  thMansion: string;
  thDate: string;
  thText: string;
  thActions: string;
  cardLetters: string;
  cardAbjad: string;
  cardTukhi: string;
  cardRoot: string;
  el: Record<ElementKey, string>;
  bukhoorTitle: string;
  copied: string;
  gridCopied: string;
  saved: string;
  harakatApplied: string;
  load: string;
  del: string;
  totalLabel: string;
  noData: string;
  noHistory: string;
  searchHistory: string;
  saveCurrent: string;
  rowSumLabel: string;
  copyGrid: string;
  exactLabel: string;
  zodiac: string[];
  planets: Record<PlanetKey, string>;
  bukhoor: Record<PlanetKey, string>;
  mansions: string[];
  presetsLabel: string;
  inputPlaceholder: string;
  spaceKey: string;
  themeLight: string;
  themeDark: string;
  languageLabel: string;
  viewDesktop: string;
  viewMobile: string;
  viewModeLabel: string;
  squares: string[];
  rankNames: Record<string, string>;
  pwaInstall: string;
  pwaInstallShort: string;
  pwaModalTitle: string;
  pwaModalDesc: string;
  pwaStep1: string;
  pwaStep2: string;
  pwaStep3: string;
  pwaGenericModalTitle: string;
  pwaGenericStep1: string;
  pwaGenericStep2: string;
  pwaGenericStep3: string;
  pwaGotIt: string;
  thSquare: string;
  thTard: string;
  thAks: string;
  thTaRank0: string;
  wafqAzlanLabel: string;
  wafqMuthallathLabel: string;
  wafqBothLabel: string;
  wafqCustomTitle: string;
  wafqMiftah: string;
  wafqMighlaq: string;
  wafqJabr: string;
  wafqRemLabel: string;
  wafqHouseLabel: string;
  lblHarakatShort: string;
  optIncludeShort: string;
  optIgnoreShort: string;
  abjadMashriqiShort: string;
  abjadMaghribiShort: string;
  dirTardShort: string;
  dirAksShort: string;
  pwaIframeDesc: string;
  pwaOpenTab: string;
}

export const I18N: Record<Lang, Translations> = {
  en: {
    title: 'اللهم صل على سيدنا محمد واله وسلم رفيع درجة ودود',
    brandShort: 'Al-Bidayah wan-Nihayah',
    subtitle: '28-Letter Abjad, Al-Ṭūkhī 9 Ranks + Rank 0 (ة), Ḥarakāt & Tanwīn, 4 Elements, Istinṭāq & 3×3 / 4×4 Awfāq',
    btnPrint: 'Print PDF',
    btnKeyboard: 'Arabic Keyboard',
    btnPutHarakat: 'Put Ḥarakāt',
    btnBackspace: 'Backspace',
    btnClear: 'Clear',
    btnPdfReport: 'Download Report',
    pdfGenerating: 'Generating PDF…',
    pdfReady: 'PDF report downloaded.',
    pdfError: 'Could not generate PDF. Please try again.',
    btnSaveHistory: 'Save',
    btnRules: 'Calculation Rules',
    lblAbjad: 'Abjad System',
    optMashriqi: 'Mashriqi (Al-Ṭūkhī / Eastern)',
    optMaghribi: 'Maghribi (North & West Africa)',
    lblDirection: '64-Row Direction',
    optTard: 'Ṭard (Forward: Row 1 → 64)',
    optAks: 'ʿAks (Reverse: Row 64 → 1)',
    lblVowels: 'Vowel Marks (ـَ ـِ ـُ ـً ـٍ ـٌ)',
    optIncludeVowels: 'Include on Letter (Same Position)',
    optIgnoreVowels: 'Ignore (Letters Only)',
    lblShaddah: 'Shaddah (ـّ) & Maddah (آ)',
    optIgnoreShaddah: 'Ignore Shaddah / آ = 1 Alif',
    optDoubleSamePos: 'Double at Same Pos (ّ) / آ = 2×ا',
    optDoubleExtraPos: 'Extra Position (ّ adds new row)',
    lblTaMarbuta: 'Tāʾ Marbūṭah (ة → ½ Fire + ½ Earth)',
    optTaHa: 'Count as هـ (5 / Rank 5)',
    optTaTa: 'Count as ت (400 / Rank 4)',
    optTaRank0: 'Al-Ṭūkhī Rank 0 (Base 0 / Abjad 5)',
    optTaHalf: 'Half of (هـ + ت) ÷ 2 (Abjad 5)',
    lblHamza: 'Standalone Hamzah (ء)',
    optHamzaAlif: 'Count as ا (1 / Rank 1)',
    optHamzaMim: 'Al-Ṭūkhī Option: م (Rank 4)',
    optHamzaJim: 'Al-Ṭūkhī Option: ج (Rank 3)',
    optHamzaIgnore: 'Ignore Lone ء (0)',
    lblSeatedHamza: 'Seated Hamzah (ؤ / ئ)',
    optSeatedCarrier: 'By Carrier (ؤ→و=6, ئ→ي=10)',
    optSeatedSound: 'By Sound (ؤ/ئ → ا=1)',
    tab1: '1. Calculation Breakdown',
    tab2: '2. 4 Elements & Istinṭāq',
    tab3: '3. Awfāq (3×3 & 4×4)',
    tab4: '4. Full 64-Row Tables',
    tab5: '5. Saved History',
    navBreakdown: 'Breakdown',
    navElements: 'Elements',
    navAwfaq: 'Awfāq',
    navTables: '64-Row Tables',
    navHistory: 'History',
    hdrElementBalance: 'Elemental Balance',
    hdrWordTotals: 'Word-by-Word Totals',
    hdrTokenBreakdown: 'Letter-by-Letter Breakdown',
    hdrElements: '4 Elements Separation & Istinṭāq',
    hdrZodiacPlanet: 'Astronomical Correspondences & Bukhoor',
    hdrWafq: 'Awfāq Magic Squares',
    subWafq: 'Azlan 4×4 Jabr: Rem 1 → House 13 · Rem 2 → House 9 · Rem 3 → House 5',
    hdrHistory: 'Saved Calculations',
    btnClearHistory: 'Clear History',
    btnConfirmClear: 'Confirm Clear',
    btnCancel: 'Cancel',
    lblSuffix: 'Suffix',
    lblPlanetOrder: 'Mod-7 Order',
    optPlanetClassical: 'Classical (1 Saturn → 7 Moon)',
    optPlanetWeekday: 'Weekday (1 Sun → 7 Saturn)',
    lblWafqSize: 'Grid',
    lblCustomNum: 'Custom Number',
    lblSelectTable: 'Select Table',
    lblSelectSquare: 'Select Square',
    lblFilterElement: 'Filter',
    optAllElements: 'All',
    thWord: 'Word',
    thLetters: 'Letters',
    thAbjad: 'Standard Abjad',
    thTukhi: 'Al-Ṭūkhī 64-Row',
    thPos: 'Pos',
    thCycle: 'Cycle',
    thRow: 'Row (طرد)',
    thLetter: 'Letter',
    thRule: 'Derivation (Letter + Ḥarakah)',
    thElement: 'Element',
    thExtracted: 'Extracted Letters',
    thCount: 'Count',
    thIstAbjad: 'Istinṭāq (Abjad)',
    thIstTukhi: 'Istinṭāq (64-Row)',
    thSource: 'Source',
    thRoundedTotal: 'Rounded Total',
    thMod4: 'Mod 4',
    thMod4El: 'Element (Mod 4)',
    thMod12: 'Mod 12',
    thZodiac: 'Zodiac Sign',
    thMod30: 'Degrees',
    thMod7: 'Mod 7',
    thPlanet: 'Planet',
    thBukhoor: 'Bukhoor',
    thMod28: 'Mod 28',
    thMansion: 'Lunar Mansion',
    thDate: 'Date',
    thText: 'Text',
    thActions: 'Actions',
    cardLetters: 'Letter Count',
    cardAbjad: 'Standard Abjad',
    cardTukhi: 'Al-Ṭūkhī 64-Row Total',
    cardRoot: 'Digital Root & Mod-4',
    el: { Fire: 'Fire', Earth: 'Earth', Air: 'Air', Water: 'Water' },
    bukhoorTitle: '7 Planets Bukhoor',
    copied: 'Summary copied to clipboard.',
    gridCopied: 'Square copied to clipboard.',
    saved: 'Saved to history.',
    harakatApplied: 'Ḥarakāt added. Use the keyboard diacritics at the cursor to refine.',
    load: 'Load',
    del: 'Delete',
    totalLabel: 'Total',
    noData: 'Enter Arabic text above to calculate.',
    noHistory: 'No saved calculations yet. Save any calculation to revisit it here.',
    searchHistory: 'Filter saved entries…',
    saveCurrent: 'Save Current Text',
    rowSumLabel: 'Constant Sum',
    copyGrid: 'Copy',
    exactLabel: '0 (Exact)',
    zodiac: [
      'Aries (♈)', 'Taurus (♉)', 'Gemini (♊)', 'Cancer (♋)',
      'Leo (♌)', 'Virgo (♍)', 'Libra (♎)', 'Scorpio (♏)',
      'Sagittarius (♐)', 'Capricorn (♑)', 'Aquarius (♒)', 'Pisces (♓)'
    ],
    planets: {
      saturn: 'Saturn (♄)', jupiter: 'Jupiter (♃)', mars: 'Mars (♂)',
      sun: 'Sun (☉)', venus: 'Venus (♀)', mercury: 'Mercury (☿)', moon: 'Moon (☽)'
    },
    bukhoor: {
      saturn: 'Liquid Storax & Labdanum (ميعة سائلة ولاذن)',
      jupiter: 'Oud & Camphor (عود وكافور)',
      mars: 'Costus (قسط)',
      sun: 'Sandarac (سندروس)',
      venus: 'Mastic (مصطكى)',
      mercury: 'Mahlab Husks (قشور محلب)',
      moon: 'Frankincense (لبان)'
    },
    mansions: [
      'Al-Sharaṭān (الشَّرَطَان)', 'Al-Buṭayn (البُطَيْن)', 'Al-Thurayyā (الثُّرَيَّا)', 'Al-Dabarān (الدَّبَرَان)',
      'Al-Haqʿah (الهَقْعَة)', 'Al-Hanʿah (الهَنْعَة)', 'Al-Dhirāʿ (الذِّرَاع)', 'Al-Nathrah (النَّثْرَة)',
      'Al-Ṭarfah (الطَّرْفَة)', 'Al-Jabhah (الجَبْهَة)', 'Al-Zubrah (الزُّبْرَة)', 'Al-Ṣarfah (الصَّرْفَة)',
      'Al-ʿAwwāʾ (العَوَّاء)', 'Al-Simāk (السِّمَاك)', 'Al-Ghafr (الغَفْر)', 'Al-Zubānā (الزُّبَانَى)',
      'Al-Iklīl (الإِكْلِيل)', 'Al-Qalb (القَلْب)', 'Al-Shawlah (الشَّوْلَة)', 'Al-Naʿāʾim (النَّعَائِم)',
      'Al-Baldah (البَلْدَة)', 'Saʿd al-Dhābiḥ (سَعْدُ الذَّابِح)', 'Saʿd Bulaʿ (سَعْدُ بُلَع)', 'Saʿd al-Suʿūd (سَعْدُ السُّعُود)',
      'Saʿd al-Akhbiyah (سَعْدُ الأَخْبِيَة)', 'Al-Fargh al-Muqaddam (الفَرْغُ المُقَدَّم)', 'Al-Fargh al-Muʾakhkhar (الفَرْغُ المُؤَخَّر)', 'Al-Rishāʾ / Baṭn al-Ḥūt (الرِّشَاء)'
    ],
    presetsLabel: 'Presets',
    inputPlaceholder: 'Type or paste Arabic text here…',
    spaceKey: 'Space',
    themeLight: 'Light',
    themeDark: 'Dark',
    languageLabel: 'Language',
    viewDesktop: 'Desktop',
    viewMobile: 'Mobile',
    viewModeLabel: 'View mode',
    squares: [
      'All 64 Rows (1–64)',
      'Square 1: Fire — الناري (1–16)',
      'Square 2: Air — الهوائي (17–32)',
      'Square 3: Water — المائي (33–48)',
      'Square 4: Earth — الترابي (49–64)'
    ],
    rankNames: {
      '1': 'Rank 1 (Base 9): أ ي ق غ',
      '2': 'Rank 2 (Base 8): ب ك ر',
      '3': 'Rank 3 (Base 7): ج ل ش',
      '4': 'Rank 4 (Base 6): د م ت',
      '5': 'Rank 5 (Base 5): ه ن ث',
      '6': 'Rank 6 (Base 4): و س خ',
      '7': 'Rank 7 (Base 3): ز ع ذ',
      '8': 'Rank 8 (Base 2): ح ف ض',
      '9': 'Rank 9 (Base 1): ط ص ظ',
      '0': 'Rank 0 (Base 0): التاء المربوطة «ة» & (هـ+ت)÷2',
      'vowels': 'Ḥarakāt & Tanwīn (ـَ ـِ ـُ ـً ـٍ ـٌ)'
    },
    pwaInstall: 'Install App',
    pwaInstallShort: 'Install',
    pwaModalTitle: 'Install on iPhone / iPad',
    pwaModalDesc: 'Add this calculator to your Home Screen for quick, fullscreen access.',
    pwaStep1: 'Tap the Share button in Safari.',
    pwaStep2: 'Scroll down and choose "Add to Home Screen".',
    pwaStep3: 'Tap "Add" to finish installing.',
    pwaGenericModalTitle: 'Install App',
    pwaGenericStep1: 'On Android Chrome: tap Menu (⋮) → "Install app" or "Add to Home screen".',
    pwaGenericStep2: 'On iPhone / iPad Safari: tap Share → "Add to Home Screen".',
    pwaGenericStep3: 'On Desktop Chrome / Edge: click the install icon in the address bar.',
    pwaGotIt: 'Got it',
    thSquare: 'Sq',
    thTard: 'Ṭard',
    thAks: 'ʿAks',
    thTaRank0: 'ة (Rank 0)',
    wafqAzlanLabel: '4×4 Azlan',
    wafqMuthallathLabel: '3×3 Muthallath',
    wafqBothLabel: 'Both',
    wafqCustomTitle: 'Custom',
    wafqMiftah: 'Miftāḥ',
    wafqMighlaq: 'Mighlāq',
    wafqJabr: 'Jabr',
    wafqRemLabel: 'Rem',
    wafqHouseLabel: 'H',
    lblHarakatShort: 'Ḥarakāt',
    optIncludeShort: 'Included',
    optIgnoreShort: 'Ignored',
    abjadMashriqiShort: 'Mashriqi',
    abjadMaghribiShort: 'Maghribi',
    dirTardShort: 'Ṭard',
    dirAksShort: 'ʿAks',
    pwaIframeDesc: 'Browser security blocks direct installation inside a preview frame. Open the app in its own tab to install it in one tap.',
    pwaOpenTab: 'Open App in Browser Tab'
  },
  ha: {
    title: 'اللهم صل على سيدنا محمد واله وسلم رفيع درجة ودود',
    brandShort: 'Al-Bidayah wan-Nihayah',
    subtitle: 'Abjad na Haruffa 28, Darajoji 9 na Al-Ṭūkhī + Darajar 0 (ة), Wasula, Abubuwa 4, Istinṭāq & Wafq 3×3 / 4×4',
    btnPrint: 'Buga PDF',
    btnKeyboard: 'Maɓallin Larabci',
    btnPutHarakat: 'Sanya Ḥarakāt',
    btnBackspace: 'Share Harafi',
    btnClear: 'Share Duka',
    btnPdfReport: 'Sauke Rahoto',
    pdfGenerating: 'Ana shirya PDF…',
    pdfReady: 'An sauke rahoton PDF.',
    pdfError: 'Ba a iya ƙirƙirar PDF ba. Sake gwadawa.',
    btnSaveHistory: 'Ajiye',
    btnRules: 'Dokokin Lissafi',
    lblAbjad: 'Tsarin Abjad',
    optMashriqi: 'Mashriqi (Al-Ṭūkhī / Gabas)',
    optMaghribi: 'Maghribi (Afirka ta Yamma)',
    lblDirection: 'Hanyar Jadawalin 64',
    optTard: 'Ṭard (Gaba: Layi 1 → 64)',
    optAks: 'ʿAks (Baya: Layi 64 → 1)',
    lblVowels: 'Wasula (ـَ ـِ ـُ ـً ـٍ ـٌ)',
    optIncludeVowels: 'Haɗa Wasali da Harafi (Layi Ɗaya)',
    optIgnoreVowels: 'Bar Wasula (Haruffa Kaɗai)',
    lblShaddah: 'Shaddah (ـّ) & Maddah (آ)',
    optIgnoreShaddah: 'Bar Shaddah / آ = Alif 1',
    optDoubleSamePos: 'Ninka a Layi Ɗaya (ّ) / آ = 2×ا',
    optDoubleExtraPos: 'Ƙara Sabon Layi ga Shaddah (ّ)',
    lblTaMarbuta: 'Tāʾ Marbūṭah (ة → ½ Wuta + ½ Ƙasa)',
    optTaHa: 'Lissafa a matsayin هـ (5)',
    optTaTa: 'Lissafa a matsayin ت (400)',
    optTaRank0: 'Darajar 0 ta Al-Ṭūkhī (Tushe 0)',
    optTaHalf: 'Rabin (هـ + ت) ÷ 2',
    lblHamza: 'Hamzah ita kaɗai (ء)',
    optHamzaAlif: 'Matsayin ا (1 / Daraja 1)',
    optHamzaMim: 'Zaɓin Al-Ṭūkhī: م (Daraja 4)',
    optHamzaJim: 'Zaɓin Al-Ṭūkhī: ج (Daraja 3)',
    optHamzaIgnore: 'Bar ء ita kaɗai (0)',
    lblSeatedHamza: 'Hamzah Mai Mazauni (ؤ / ئ)',
    optSeatedCarrier: 'Bisa Mazauni (ؤ→و=6, ئ→ي=10)',
    optSeatedSound: 'Bisa Sauti (ؤ/ئ → ا=1)',
    tab1: '1. Cikakken Lissafi',
    tab2: '2. Abubuwa 4 & Istinṭāq',
    tab3: '3. Wafq (3×3 & 4×4)',
    tab4: '4. Jadawalin 64',
    tab5: '5. Tarihin Lissafi',
    navBreakdown: 'Lissafi',
    navElements: 'Abubuwa 4',
    navAwfaq: 'Wafq',
    navTables: 'Jadawalin 64',
    navHistory: 'Tarihi',
    hdrElementBalance: 'Daidaiton Abubuwa 4',
    hdrWordTotals: 'Jimillar Kalma-da-Kalma',
    hdrTokenBreakdown: 'Cikakken Bayanin Kowane Harafi',
    hdrElements: 'Raba Abubuwa 4 & Istinṭāq',
    hdrZodiacPlanet: 'Burji, Darajoji, Tauraro, Bukhūr & Gidan Wata',
    hdrWafq: 'Murabba\'in Wafq',
    subWafq: 'Azlan 4×4 Jabr: Ragi 1 → Gida 13 · Ragi 2 → Gida 9 · Ragi 3 → Gida 5',
    hdrHistory: 'Abubuwan da Aka Ajiye',
    btnClearHistory: 'Share Tarihi',
    btnConfirmClear: 'Tabbatar',
    btnCancel: 'Soke',
    lblSuffix: 'Ƙari',
    lblPlanetOrder: 'Tsarin Mod-7',
    optPlanetClassical: 'Na Gargajiya (1 Zuhal → 7 Qamar)',
    optPlanetWeekday: 'Kwanakin Mako (1 Rana → 7 Zuhal)',
    lblWafqSize: 'Tsari',
    lblCustomNum: 'Lambar Kanka',
    lblSelectTable: 'Zaɓi Jadawali',
    lblSelectSquare: 'Zaɓi Murabba\'i',
    lblFilterElement: 'Tace',
    optAllElements: 'Duka',
    thWord: 'Kalma',
    thLetters: 'Haruffa',
    thAbjad: 'Abjad',
    thTukhi: 'Al-Ṭūkhī 64',
    thPos: 'Matsayi',
    thCycle: 'Zagaye',
    thRow: 'Layi (طرد)',
    thLetter: 'Harafi',
    thRule: 'Lissafi (Harafi + Wasali)',
    thElement: 'Abu',
    thExtracted: 'Haruffan da Aka Cire',
    thCount: 'Yawa',
    thIstAbjad: 'Istinṭāq (Abjad)',
    thIstTukhi: 'Istinṭāq (64-Layi)',
    thSource: 'Tushe',
    thRoundedTotal: 'Jimillar da Aka Zagaye',
    thMod4: 'Mod 4',
    thMod4El: 'Abu (Mod 4)',
    thMod12: 'Mod 12',
    thZodiac: 'Burji',
    thMod30: 'Darajoji',
    thMod7: 'Mod 7',
    thPlanet: 'Tauraro',
    thBukhoor: 'Bukhūr',
    thMod28: 'Mod 28',
    thMansion: 'Gidan Wata',
    thDate: 'Kwanan Wata',
    thText: 'Rubutu',
    thActions: 'Aiki',
    cardLetters: 'Yawan Haruffa',
    cardAbjad: 'Abjad na Asali',
    cardTukhi: 'Jimillar Al-Ṭūkhī 64',
    cardRoot: 'Tushen Lamba (1–9)',
    el: { Fire: 'Wuta', Earth: 'Ƙasa', Air: 'Iska', Water: 'Ruwa' },
    bukhoorTitle: 'Turaren Taurari 7 (Bukhūr)',
    copied: 'An kwafi sakamakon.',
    gridCopied: 'An kwafi murabba\'in.',
    saved: 'An ajiye a tarihi.',
    harakatApplied: 'An sanya ḥarakāt. Danna kowane wasali don gyara.',
    load: 'Buɗe',
    del: 'Goge',
    totalLabel: 'Jimilla',
    noData: 'Rubuta Larabci a sama don lissafi.',
    noHistory: 'Babu abin da aka ajiye tukuna.',
    searchHistory: 'Nemo a tarihi…',
    saveCurrent: 'Ajiye Rubutun Yanzu',
    rowSumLabel: 'Jimillar Layi',
    copyGrid: 'Kwafi',
    exactLabel: '0 (Daidai)',
    zodiac: [
      'Al-Ḥamal / Rago (♈)', 'Ath-Thawr / Sa (♉)', 'Al-Jawzāʾ / Tagwaye (♊)', 'As-Saraṭān / Ƙaguwa (♋)',
      'Al-Asad / Zaki (♌)', 'As-Sunbulah / Budurwa (♍)', 'Al-Mīzān / Sikeli (♎)', 'Al-ʿAqrab / Kunama (♏)',
      'Al-Qaws / Baka (♐)', 'Al-Jady / Akuya (♑)', 'Ad-Dalw / Guga (♒)', 'Al-Ḥūt / Kifi (♓)'
    ],
    planets: {
      saturn: 'Zuhal / Saturn (♄)', jupiter: 'Al-Mushtarī / Jupiter (♃)', mars: 'Al-Mirrīkh / Mars (♂)',
      sun: 'Shams / Rana (☉)', venus: 'Az-Zuharah / Venus (♀)', mercury: 'ʿUṭārid / Mercury (☿)', moon: 'Qamar / Wata (☽)'
    },
    bukhoor: {
      saturn: 'Maiʿah Sāʾilah & Lādhan (ميعة سائلة ولاذن)',
      jupiter: 'Turaren ʿŪd & Kāfūr (عود وكافور)',
      mars: 'Qisṭ / Costus (قسط)',
      sun: 'Sandarūs (سندروس)',
      venus: 'Maṣṭakā / Mastic (مصطكى)',
      mercury: 'Bawon Mahlab (قشور محلب)',
      moon: 'Lubān / Frankincense (لبان)'
    },
    mansions: [
      'Al-Sharaṭān (الشَّرَطَان)', 'Al-Buṭayn (البُطَيْن)', 'Al-Thurayyā (الثُّرَيَّا)', 'Al-Dabarān (الدَّبَرَان)',
      'Al-Haqʿah (الهَقْعَة)', 'Al-Hanʿah (الهَنْعَة)', 'Al-Dhirāʿ (الذِّرَاع)', 'Al-Nathrah (النَّثْرَة)',
      'Al-Ṭarfah (الطَّرْفَة)', 'Al-Jabhah (الجَبْهَة)', 'Al-Zubrah (الزُّبْرَة)', 'Al-Ṣarfah (الصَّرْفَة)',
      'Al-ʿAwwāʾ (العَوَّاء)', 'Al-Simāk (السِّمَاك)', 'Al-Ghafr (الغَفْر)', 'Al-Zubānā (الزُّبَانَى)',
      'Al-Iklīl (الإِكْلِيل)', 'Al-Qalb (القَلْب)', 'Al-Shawlah (الشَّوْلَة)', 'Al-Naʿāʾim (النَّعَائِم)',
      'Al-Baldah (البَلْدَة)', 'Saʿd al-Dhābiḥ (سَعْدُ الذَّابِح)', 'Saʿd Bulaʿ (سَعْدُ بُلَع)', 'Saʿd al-Suʿūd (سَعْدُ السُّعُود)',
      'Saʿd al-Akhbiyah (سَعْدُ الأَخْبِيَة)', 'Al-Fargh al-Muqaddam (الفَرْغُ المُقَدَّم)', 'Al-Fargh al-Muʾakhkhar (الفَرْغُ المُؤَخَّر)', 'Al-Rishāʾ / Baṭn al-Ḥūt (الرِّشَاء)'
    ],
    presetsLabel: 'Misalai',
    inputPlaceholder: 'Rubuta Larabci a nan…',
    spaceKey: 'Sarari',
    themeLight: 'Haske',
    themeDark: 'Duhu',
    languageLabel: 'Harshe',
    viewDesktop: 'Kwamfuta',
    viewMobile: 'Wayar',
    viewModeLabel: 'Yanayin kallo',
    squares: [
      'Dukkan Layuka 64 (1–64)',
      'Murabba\'i 1: Wuta — الناري (1–16)',
      'Murabba\'i 2: Iska — الهوائي (17–32)',
      'Murabba\'i 3: Ruwa — المائي (33–48)',
      'Murabba\'i 4: Ƙasa — الترابي (49–64)'
    ],
    rankNames: {
      '1': 'Daraja 1 (Tushe 9): أ ي ق غ',
      '2': 'Daraja 2 (Tushe 8): ب ك ر',
      '3': 'Daraja 3 (Tushe 7): ج ل ش',
      '4': 'Daraja 4 (Tushe 6): د م ت',
      '5': 'Daraja 5 (Tushe 5): ه ن ث',
      '6': 'Daraja 6 (Tushe 4): و س خ',
      '7': 'Daraja 7 (Tushe 3): ز ع ذ',
      '8': 'Daraja 8 (Tushe 2): ح ف ض',
      '9': 'Daraja 9 (Tushe 1): ط ص ظ',
      '0': 'Daraja 0 (Tushe 0): التاء المربوطة «ة» & (هـ+ت)÷2',
      'vowels': 'Wasula & Tanwīn (ـَ ـِ ـُ ـً ـٍ ـٌ)'
    },
    pwaInstall: 'Sanya App',
    pwaInstallShort: 'Sanya',
    pwaModalTitle: 'Sanya a iPhone / iPad',
    pwaModalDesc: 'Ƙara wannan manhaja a allon gida domin buɗewa cikin sauƙi.',
    pwaStep1: 'Danna maɓallin Share a Safari.',
    pwaStep2: 'Zaɓi "Add to Home Screen".',
    pwaStep3: 'Danna "Add" don kammalawa.',
    pwaGenericModalTitle: 'Sanya App',
    pwaGenericStep1: 'A Android Chrome: danna Menu (⋮) → "Install app" ko "Add to Home screen".',
    pwaGenericStep2: 'A iPhone / iPad Safari: danna Share → "Add to Home Screen".',
    pwaGenericStep3: 'A kwamfuta Chrome / Edge: danna alamar install a sandar adireshi.',
    pwaGotIt: 'Na gane',
    thSquare: 'M.',
    thTard: 'Ṭard',
    thAks: 'ʿAks',
    thTaRank0: 'ة (Daraja 0)',
    wafqAzlanLabel: '4×4 Azlan',
    wafqMuthallathLabel: '3×3 Muthallath',
    wafqBothLabel: 'Duka',
    wafqCustomTitle: 'Na Kanka',
    wafqMiftah: 'Miftāḥ',
    wafqMighlaq: 'Mighlāq',
    wafqJabr: 'Jabr',
    wafqRemLabel: 'Ragi',
    wafqHouseLabel: 'G',
    lblHarakatShort: 'Wasula',
    optIncludeShort: 'An Haɗa',
    optIgnoreShort: 'An Bari',
    abjadMashriqiShort: 'Mashriqi',
    abjadMaghribiShort: 'Maghribi',
    dirTardShort: 'Ṭard',
    dirAksShort: 'ʿAks',
    pwaIframeDesc: 'Tsaron burauza yana hana sanya manhaja kai tsaye a cikin wannan taga. Buɗe manhajar a sabon shafi don sanyawa cikin sauƙi.',
    pwaOpenTab: 'Buɗe Manhaja a Sabon Shafi'
  },
  ar: {
    title: 'اللهم صل على سيدنا محمد واله وسلم رفيع درجة ودود',
    brandShort: 'البداية والنهاية',
    subtitle: 'حساب الجمل والمراتب الـ ٩ ومرتبة الصفر (ة) والحركات والتنوين والطبائع الأربع والاستنطاق والأوفاق',
    btnPrint: 'طباعة PDF',
    btnKeyboard: 'لوحة المفاتيح',
    btnPutHarakat: 'وضع الحركات',
    btnBackspace: 'مسح للخلف',
    btnClear: 'مسح الكل',
    btnPdfReport: 'تحميل تقرير PDF',
    pdfGenerating: 'جارٍ إنشاء ملف PDF…',
    pdfReady: 'تم تحميل تقرير PDF.',
    pdfError: 'تعذر إنشاء ملف PDF. حاول مرة أخرى.',
    btnSaveHistory: 'حفظ',
    btnRules: 'قواعد الحساب',
    lblAbjad: 'نظام الجمل',
    optMashriqi: 'مشرقي (طريقة الطوخي)',
    optMaghribi: 'مغربي (المغرب وغرب أفريقيا)',
    lblDirection: 'اتجاه الجدول (٦٤ سطراً)',
    optTard: 'طرد (من ١ إلى ٦٤)',
    optAks: 'عكس (من ٦٤ إلى ١)',
    lblVowels: 'الحركات والتنوين (ـَ ـِ ـُ ـً ـٍ ـٌ)',
    optIncludeVowels: 'تضمين الحركة مع الحرف (نفس الموقع)',
    optIgnoreVowels: 'تجاهل الحركات (الحروف فقط)',
    lblShaddah: 'الشَّدَّة (ـّ) والمدَّة (آ)',
    optIgnoreShaddah: 'تجاهل الشدة / آ = ألف واحدة',
    optDoubleSamePos: 'مضاعفة الحرف في نفس الموقع / آ = ٢×ا',
    optDoubleExtraPos: 'احتساب الشدة بموقع إضافي مستقل',
    lblTaMarbuta: 'التاء المربوطة (ة ← ½ نار + ½ تراب)',
    optTaHa: 'كالهاء هـ (٥ / المرتبة ٥)',
    optTaTa: 'كالتاء ت (٤٠٠ / المرتبة ٤)',
    optTaRank0: 'مرتبة الصفر للطوخي (أساس ٠)',
    optTaHalf: 'نصف (هـ + ت) ÷ ٢',
    lblHamza: 'الهمزة المفردة (ء)',
    optHamzaAlif: 'كالألف ا (١ / المرتبة ١)',
    optHamzaMim: 'اختيار الطوخي: م (المرتبة ٤)',
    optHamzaJim: 'اختيار الطوخي: ج (المرتبة ٣)',
    optHamzaIgnore: 'تجاهل الهمزة المفردة (٠)',
    lblSeatedHamza: 'الهمزة على كرسي (ؤ / ئ)',
    optSeatedCarrier: 'بحسب الكرسي (ؤ←و=٦، ئ←ي=١٠)',
    optSeatedSound: 'بحسب اللفظ (ؤ/ئ ← ا=١)',
    tab1: '١. تفصيل الحساب',
    tab2: '٢. الطبائع الأربع والاستنطاق',
    tab3: '٣. الأوفاق (مثلث ومربع)',
    tab4: '٤. جداول المراتب الـ ٦٤',
    tab5: '٥. السجل المحفوظ',
    navBreakdown: 'الحساب',
    navElements: 'الطبائع',
    navAwfaq: 'الأوفاق',
    navTables: 'جداول ٦٤',
    navHistory: 'السجل',
    hdrElementBalance: 'توازن الطبائع',
    hdrWordTotals: 'مجموع كل كلمة',
    hdrTokenBreakdown: 'تفصيل كل حرف وحركته',
    hdrElements: 'فصل الطبائع الأربع والاستنطاق',
    hdrZodiacPlanet: 'الأبراج والكواكب والبخورات والمنازل القمرية',
    hdrWafq: 'الأوفاق (مربع أزلن ومثلث)',
    subWafq: 'جبر مربع أزلن: باقي ١ ← بيت ١٣ · باقي ٢ ← بيت ٩ · باقي ٣ ← بيت ٥',
    hdrHistory: 'العمليات المحفوظة',
    btnClearHistory: 'مسح السجل',
    btnConfirmClear: 'تأكيد المسح',
    btnCancel: 'إلغاء',
    lblSuffix: 'اللاحقة',
    lblPlanetOrder: 'ترتيب الكواكب',
    optPlanetClassical: 'الترتيب الفلكي (١ زحل ← ٧ القمر)',
    optPlanetWeekday: 'ترتيب الأيام (١ الشمس ← ٧ زحل)',
    lblWafqSize: 'الوفق',
    lblCustomNum: 'عدد مخصص',
    lblSelectTable: 'اختر الجدول',
    lblSelectSquare: 'اختر التربيع',
    lblFilterElement: 'تصفية',
    optAllElements: 'الكل',
    thWord: 'الكلمة',
    thLetters: 'الحروف',
    thAbjad: 'الجمل الكبير',
    thTukhi: 'جدول ٦٤',
    thPos: 'الموقع',
    thCycle: 'الدورة',
    thRow: 'السطر (طرد)',
    thLetter: 'الحرف',
    thRule: 'الحساب (الحرف + الحركة)',
    thElement: 'الطبع',
    thExtracted: 'المستخرج بالترتيب',
    thCount: 'العدد',
    thIstAbjad: 'الاستنطاق (جمل)',
    thIstTukhi: 'الاستنطاق (٦٤)',
    thSource: 'المصدر',
    thRoundedTotal: 'المجموع المقرب',
    thMod4: 'باقي ٤',
    thMod4El: 'الطبع (باقي ٤)',
    thMod12: 'باقي ١٢',
    thZodiac: 'البرج',
    thMod30: 'الدرجات',
    thMod7: 'باقي ٧',
    thPlanet: 'الكوكب',
    thBukhoor: 'البخور',
    thMod28: 'باقي ٢٨',
    thMansion: 'المنزلة القمرية',
    thDate: 'التاريخ',
    thText: 'النص',
    thActions: 'إجراء',
    cardLetters: 'عدد الحروف',
    cardAbjad: 'حساب الجمل',
    cardTukhi: 'مجموع الطوخي (٦٤)',
    cardRoot: 'الجمع الصغير وباقي ٤',
    el: { Fire: 'نار', Earth: 'تراب', Air: 'هواء', Water: 'ماء' },
    bukhoorTitle: 'بخورات الكواكب السبعة',
    copied: 'تم نسخ الملخص.',
    gridCopied: 'تم نسخ الوفق.',
    saved: 'تم الحفظ في السجل.',
    harakatApplied: 'تم وضع الحركات. يمكنك استخدام أزرار التشكيل عند المؤشر.',
    load: 'فتح',
    del: 'حذف',
    totalLabel: 'المجموع',
    noData: 'أدخل النص العربي أعلاه للحساب.',
    noHistory: 'لا توجد عمليات محفوظة بعد.',
    searchHistory: 'بحث في السجل…',
    saveCurrent: 'حفظ النص الحالي',
    rowSumLabel: 'ثابت الوفق',
    copyGrid: 'نسخ',
    exactLabel: '٠ (صحيح)',
    zodiac: [
      'الحمل (♈)', 'الثور (♉)', 'الجوزاء (♊)', 'السرطان (♋)',
      'الأسد (♌)', 'العذراء / السنبلة (♍)', 'الميزان (♎)', 'العقرب (♏)',
      'القوس (♐)', 'الجدي (♑)', 'الدلو (♒)', 'الحوت (♓)'
    ],
    planets: {
      saturn: 'زحل (♄)', jupiter: 'المشتري (♃)', mars: 'المريخ (♂)',
      sun: 'الشمس (☉)', venus: 'الزهرة (♀)', mercury: 'عطارد (☿)', moon: 'القمر (☽)'
    },
    bukhoor: {
      saturn: 'ميعة سائلة ولاذن',
      jupiter: 'عود وكافور',
      mars: 'قسط',
      sun: 'سندروس',
      venus: 'مصطكى',
      mercury: 'قشور محلب',
      moon: 'لبان'
    },
    mansions: [
      'الشَّرَطَان', 'البُطَيْن', 'الثُّرَيَّا', 'الدَّبَرَان',
      'الهَقْعَة', 'الهَنْعَة', 'الذِّرَاع', 'النَّثْرَة',
      'الطَّرْفَة', 'الجَبْهَة', 'الزُّبْرَة', 'الصَّرْفَة',
      'العَوَّاء', 'السِّمَاك', 'الغَفْر', 'الزُّبَانَى',
      'الإِكْلِيل', 'القَلْب', 'الشَّوْلَة', 'النَّعَائِم',
      'البَلْدَة', 'سَعْدُ الذَّابِح', 'سَعْدُ بُلَع', 'سَعْدُ السُّعُود',
      'سَعْدُ الأَخْبِيَة', 'الفَرْغُ المُقَدَّم', 'الفَرْغُ المُؤَخَّر', 'الرِّشَاء (بَطْنُ الحُوت)'
    ],
    presetsLabel: 'نماذج',
    inputPlaceholder: 'اكتب أو الصق النص العربي هنا…',
    spaceKey: 'مسافة',
    themeLight: 'فاتح',
    themeDark: 'داكن',
    languageLabel: 'اللغة',
    viewDesktop: 'سطح المكتب',
    viewMobile: 'الجوال',
    viewModeLabel: 'وضع العرض',
    squares: [
      'كل الأسطر الـ ٦٤ (١–٦٤)',
      'التربيع ١: الناري (١–١٦)',
      'التربيع ٢: الهوائي (١٧–٣٢)',
      'التربيع ٣: المائي (٣٣–٤٨)',
      'التربيع ٤: الترابي (٤٩–٦٤)'
    ],
    rankNames: {
      '1': 'المرتبة ١ (أساس ٩): أ ي ق غ',
      '2': 'المرتبة ٢ (أساس ٨): ب ك ر',
      '3': 'المرتبة ٣ (أساس ٧): ج ل ش',
      '4': 'المرتبة ٤ (أساس ٦): د م ت',
      '5': 'المرتبة ٥ (أساس ٥): ه ن ث',
      '6': 'المرتبة ٦ (أساس ٤): و س خ',
      '7': 'المرتبة ٧ (أساس ٣): ز ع ذ',
      '8': 'المرتبة ٨ (أساس ٢): ح ف ض',
      '9': 'المرتبة ٩ (أساس ١): ط ص ظ',
      '0': 'المرتبة ٠ (أساس ٠): التاء المربوطة «ة» و (هـ+ت)÷٢',
      'vowels': 'الحركات والتنوين (ـَ ـِ ـُ ـً ـٍ ـٌ)'
    },
    pwaInstall: 'تثبيت التطبيق',
    pwaInstallShort: 'تثبيت',
    pwaModalTitle: 'التثبيت على iPhone / iPad',
    pwaModalDesc: 'أضف الحاسبة إلى الشاشة الرئيسية للوصول السريع بملء الشاشة.',
    pwaStep1: 'اضغط على زر المشاركة في متصفح Safari.',
    pwaStep2: 'مرر للأسفل واختر "إضافة إلى الصفحة الرئيسية".',
    pwaStep3: 'اضغط على "إضافة" لإتمام التثبيت.',
    pwaGenericModalTitle: 'تثبيت التطبيق',
    pwaGenericStep1: 'على أندرويد (Chrome): اضغط على القائمة (⋮) ← "تثبيت التطبيق".',
    pwaGenericStep2: 'على آيفون / آيباد (Safari): اضغط على مشاركة ← "إضافة إلى الصفحة الرئيسية".',
    pwaGenericStep3: 'على الكمبيوتر (Chrome / Edge): اضغط على أيقونة التثبيت في شريط العنوان.',
    pwaGotIt: 'حسناً',
    thSquare: 'التربيع',
    thTard: 'طرد',
    thAks: 'عكس',
    thTaRank0: 'ة (المرتبة ٠)',
    wafqAzlanLabel: '٤×٤ أزلن',
    wafqMuthallathLabel: '٣×٣ مثلث',
    wafqBothLabel: 'كلاهما',
    wafqCustomTitle: 'عدد مخصص',
    wafqMiftah: 'المفتاح',
    wafqMighlaq: 'المغلاق',
    wafqJabr: 'الجبر',
    wafqRemLabel: 'باقي',
    wafqHouseLabel: 'بيت',
    lblHarakatShort: 'الحركات',
    optIncludeShort: 'مضمّنة',
    optIgnoreShort: 'متجاهلة',
    abjadMashriqiShort: 'مشرقي',
    abjadMaghribiShort: 'مغربي',
    dirTardShort: 'طرد',
    dirAksShort: 'عكس',
    pwaIframeDesc: 'أمان المتصفح يمنع التثبيت المباشر داخل إطار المعاينة. افتح التطبيق في تبويب مستقل لتثبيته بضغطة واحدة.',
    pwaOpenTab: 'افتح التطبيق في تبويب المتصفح'
  },
  fr: {
    title: 'اللهم صل على سيدنا محمد واله وسلم رفيع درجة ودود',
    brandShort: 'Al-Bidayah wan-Nihayah',
    subtitle: 'Abjad 28 Lettres, 9 Rangs d\'Al-Ṭūkhī + Rang 0 (ة), Voyelles & Tanwīn, 4 Éléments, Istinṭāq & Carrés 3×3 / 4×4',
    btnPrint: 'Imprimer PDF',
    btnKeyboard: 'Clavier Arabe',
    btnPutHarakat: 'Mettre Ḥarakāt',
    btnBackspace: 'Retour',
    btnClear: 'Effacer',
    btnPdfReport: 'Rapport PDF',
    pdfGenerating: 'Génération du PDF…',
    pdfReady: 'Rapport PDF téléchargé.',
    pdfError: 'Impossible de générer le PDF. Veuillez réessayer.',
    btnSaveHistory: 'Enregistrer',
    btnRules: 'Règles de Calcul',
    lblAbjad: 'Système Abjad',
    optMashriqi: 'Machriqi (Al-Ṭūkhī / Oriental)',
    optMaghribi: 'Maghrébin (Afrique du Nord / Ouest)',
    lblDirection: 'Direction (64 Lignes)',
    optTard: 'Ṭard (Avant : Ligne 1 → 64)',
    optAks: 'ʿAks (Inverse : Ligne 64 → 1)',
    lblVowels: 'Voyelles (ـَ ـِ ـُ ـً ـٍ ـٌ)',
    optIncludeVowels: 'Inclure sur la Lettre (Même Position)',
    optIgnoreVowels: 'Ignorer (Lettres Uniquement)',
    lblShaddah: 'Shaddah (ـّ) & Maddah (آ)',
    optIgnoreShaddah: 'Ignorer Shaddah / آ = 1 Alif',
    optDoubleSamePos: 'Doubler sur Même Pos (ّ) / آ = 2×ا',
    optDoubleExtraPos: 'Position Supplémentaire (ّ ajoute une ligne)',
    lblTaMarbuta: 'Tāʾ Marbūṭah (ة → ½ Feu + ½ Terre)',
    optTaHa: 'Comme هـ (5 / Rang 5)',
    optTaTa: 'Comme ت (400 / Rang 4)',
    optTaRank0: 'Rang 0 d\'Al-Ṭūkhī (Base 0)',
    optTaHalf: 'Moitié de (هـ + ت) ÷ 2',
    lblHamza: 'Hamzah Isolée (ء)',
    optHamzaAlif: 'Comme ا (1 / Rang 1)',
    optHamzaMim: 'Option Al-Ṭūkhī : م (Rang 4)',
    optHamzaJim: 'Option Al-Ṭūkhī : ج (Rang 3)',
    optHamzaIgnore: 'Ignorer ء isolée (0)',
    lblSeatedHamza: 'Hamzah Portée (ؤ / ئ)',
    optSeatedCarrier: 'Par Support (ؤ→و=6, ئ→ي=10)',
    optSeatedSound: 'Par Son (ؤ/ئ → ا=1)',
    tab1: '1. Détails du Calcul',
    tab2: '2. Les 4 Éléments & Istinṭāq',
    tab3: '3. Carrés Magiques (3×3 & 4×4)',
    tab4: '4. Tables Complètes (64 Lignes)',
    tab5: '5. Historique',
    navBreakdown: 'Détails',
    navElements: 'Éléments',
    navAwfaq: 'Awfāq',
    navTables: 'Tables 64',
    navHistory: 'Historique',
    hdrElementBalance: 'Équilibre Élémentaire',
    hdrWordTotals: 'Totaux Mot par Mot',
    hdrTokenBreakdown: 'Détail Lettre par Lettre',
    hdrElements: 'Séparation des 4 Éléments & Istinṭāq',
    hdrZodiacPlanet: 'Correspondances Astronomiques & Encens',
    hdrWafq: 'Carrés Magiques Awfāq',
    subWafq: 'Jabr Azlan 4×4 : Reste 1 → Case 13 · Reste 2 → Case 9 · Reste 3 → Case 5',
    hdrHistory: 'Calculs Enregistrés',
    btnClearHistory: 'Vider l\'Historique',
    btnConfirmClear: 'Confirmer',
    btnCancel: 'Annuler',
    lblSuffix: 'Suffixe',
    lblPlanetOrder: 'Ordre Mod-7',
    optPlanetClassical: 'Classique (1 Saturne → 7 Lune)',
    optPlanetWeekday: 'Semaine (1 Soleil → 7 Saturne)',
    lblWafqSize: 'Grille',
    lblCustomNum: 'Nombre',
    lblSelectTable: 'Choisir Table',
    lblSelectSquare: 'Choisir Carré',
    lblFilterElement: 'Filtrer',
    optAllElements: 'Tous',
    thWord: 'Mot',
    thLetters: 'Lettres',
    thAbjad: 'Abjad Standard',
    thTukhi: 'Al-Ṭūkhī 64',
    thPos: 'Pos',
    thCycle: 'Cycle',
    thRow: 'Ligne (طرد)',
    thLetter: 'Lettre',
    thRule: 'Calcul (Lettre + Voyelle)',
    thElement: 'Élément',
    thExtracted: 'Lettres Extraites',
    thCount: 'Nb',
    thIstAbjad: 'Istinṭāq (Abjad)',
    thIstTukhi: 'Istinṭāq (64)',
    thSource: 'Source',
    thRoundedTotal: 'Total Arrondi',
    thMod4: 'Mod 4',
    thMod4El: 'Élément (Mod 4)',
    thMod12: 'Mod 12',
    thZodiac: 'Signe',
    thMod30: 'Degrés',
    thMod7: 'Mod 7',
    thPlanet: 'Planète',
    thBukhoor: 'Encens',
    thMod28: 'Mod 28',
    thMansion: 'Manzil Lunaire',
    thDate: 'Date',
    thText: 'Texte',
    thActions: 'Actions',
    cardLetters: 'Nombre de Lettres',
    cardAbjad: 'Abjad Standard',
    cardTukhi: 'Total Al-Ṭūkhī 64',
    cardRoot: 'Racine Numérique & Mod-4',
    el: { Fire: 'Feu', Earth: 'Terre', Air: 'Air', Water: 'Eau' },
    bukhoorTitle: 'Encens des 7 Planètes (Bukhūr)',
    copied: 'Résumé copié.',
    gridCopied: 'Carré copié.',
    saved: 'Enregistré dans l\'historique.',
    harakatApplied: 'Ḥarakāt ajoutés. Utilisez les touches de voyelles au curseur.',
    load: 'Charger',
    del: 'Supprimer',
    totalLabel: 'Total',
    noData: 'Entrez un texte arabe ci-dessus.',
    noHistory: 'Aucun calcul enregistré.',
    searchHistory: 'Filtrer l\'historique…',
    saveCurrent: 'Enregistrer le Texte Actuel',
    rowSumLabel: 'Somme Constante',
    copyGrid: 'Copier',
    exactLabel: '0 (Exact)',
    zodiac: [
      'Bélier (♈)', 'Taureau (♉)', 'Gémeaux (♊)', 'Cancer (♋)',
      'Lion (♌)', 'Vierge (♍)', 'Balance (♎)', 'Scorpion (♏)',
      'Sagittaire (♐)', 'Capricorne (♑)', 'Verseau (♒)', 'Poissons (♓)'
    ],
    planets: {
      saturn: 'Saturne (♄)', jupiter: 'Jupiter (♃)', mars: 'Mars (♂)',
      sun: 'Soleil (☉)', venus: 'Vénus (♀)', mercury: 'Mercure (☿)', moon: 'Lune (☽)'
    },
    bukhoor: {
      saturn: 'Styrax liquide & Labdanum (ميعة سائلة ولاذن)',
      jupiter: 'Bois d\'Oud & Camphre (عود وكافور)',
      mars: 'Costus (قسط)',
      sun: 'Sandaraque (سندروس)',
      venus: 'Mastic / Lentisque (مصطكى)',
      mercury: 'Écorces de Mahaleb (قشور محلب)',
      moon: 'Encens Oliban (لبان)'
    },
    mansions: [
      'Al-Sharaṭān (الشَّرَطَان)', 'Al-Buṭayn (البُطَيْن)', 'Al-Thurayyā (الثُّرَيَّا)', 'Al-Dabarān (الدَّبَرَان)',
      'Al-Haqʿah (الهَقْعَة)', 'Al-Hanʿah (الهَنْعَة)', 'Al-Dhirāʿ (الذِّرَاع)', 'Al-Nathrah (النَّثْرَة)',
      'Al-Ṭarfah (الطَّرْفَة)', 'Al-Jabhah (الجَبْهَة)', 'Al-Zubrah (الزُّبْرَة)', 'Al-Ṣarfah (الصَّرْفَة)',
      'Al-ʿAwwāʾ (العَوَّاء)', 'Al-Simāk (السِّمَاك)', 'Al-Ghafr (الغَفْر)', 'Al-Zubānā (الزُّبَانَى)',
      'Al-Iklīl (الإِكْلِيل)', 'Al-Qalb (القَلْب)', 'Al-Shawlah (الشَّوْلَة)', 'Al-Naʿāʾim (النَّعَائِم)',
      'Al-Baldah (البَلْدَة)', 'Saʿd al-Dhābiḥ (سَعْدُ الذَّابِح)', 'Saʿd Bulaʿ (سَعْدُ بُلَع)', 'Saʿd al-Suʿūd (سَعْدُ السُّعُود)',
      'Saʿd al-Akhbiyah (سَعْدُ الأَخْبِيَة)', 'Al-Fargh al-Muqaddam (الفَرْغُ المُقَدَّم)', 'Al-Fargh al-Muʾakhkhar (الفَرْغُ المُؤَخَّر)', 'Al-Rishāʾ / Baṭn al-Ḥūt (الرِّشَاء)'
    ],
    presetsLabel: 'Exemples',
    inputPlaceholder: 'Saisissez du texte arabe ici…',
    spaceKey: 'Espace',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    languageLabel: 'Langue',
    viewDesktop: 'Bureau',
    viewMobile: 'Mobile',
    viewModeLabel: 'Mode d\'affichage',
    squares: [
      'Toutes les 64 Lignes (1–64)',
      'Carré 1 : Feu — الناري (1–16)',
      'Carré 2 : Air — الهوائي (17–32)',
      'Carré 3 : Eau — المائي (33–48)',
      'Carré 4 : Terre — الترابي (49–64)'
    ],
    rankNames: {
      '1': 'Rang 1 (Base 9) : أ ي ق غ',
      '2': 'Rang 2 (Base 8) : ب ك ر',
      '3': 'Rang 3 (Base 7) : ج ل ش',
      '4': 'Rang 4 (Base 6) : د م ت',
      '5': 'Rang 5 (Base 5) : ه ن ث',
      '6': 'Rang 6 (Base 4) : و س خ',
      '7': 'Rang 7 (Base 3) : ز ع ذ',
      '8': 'Rang 8 (Base 2) : ح ف ض',
      '9': 'Rang 9 (Base 1) : ط ص ظ',
      '0': 'Rang 0 (Base 0) : التاء المربوطة «ة» & (هـ+ت)÷2',
      'vowels': 'Ḥarakāt & Tanwīn (ـَ ـِ ـُ ـً ـٍ ـٌ)'
    },
    pwaInstall: 'Installer',
    pwaInstallShort: 'Installer',
    pwaModalTitle: 'Installer sur iPhone / iPad',
    pwaModalDesc: 'Ajoutez cette calculatrice à votre écran d’accueil pour un accès rapide.',
    pwaStep1: 'Appuyez sur le bouton Partager dans Safari.',
    pwaStep2: 'Sélectionnez « Sur l’écran d’accueil ».',
    pwaStep3: 'Appuyez sur « Ajouter » pour terminer.',
    pwaGenericModalTitle: 'Installer l’application',
    pwaGenericStep1: 'Sur Android Chrome : menu (⋮) → « Installer l’application ».',
    pwaGenericStep2: 'Sur iPhone / iPad Safari : Partager → « Sur l’écran d’accueil ».',
    pwaGenericStep3: 'Sur ordinateur Chrome / Edge : cliquez sur l’icône d’installation dans la barre d’adresse.',
    pwaGotIt: 'Compris',
    thSquare: 'C.',
    thTard: 'Ṭard',
    thAks: 'ʿAks',
    thTaRank0: 'ة (Rang 0)',
    wafqAzlanLabel: '4×4 Azlan',
    wafqMuthallathLabel: '3×3 Muthallath',
    wafqBothLabel: 'Les deux',
    wafqCustomTitle: 'Personnalisé',
    wafqMiftah: 'Miftāḥ',
    wafqMighlaq: 'Mighlāq',
    wafqJabr: 'Jabr',
    wafqRemLabel: 'Reste',
    wafqHouseLabel: 'C',
    lblHarakatShort: 'Ḥarakāt',
    optIncludeShort: 'Incluses',
    optIgnoreShort: 'Ignorées',
    abjadMashriqiShort: 'Machriqi',
    abjadMaghribiShort: 'Maghrébin',
    dirTardShort: 'Ṭard',
    dirAksShort: 'ʿAks',
    pwaIframeDesc: 'La sécurité du navigateur bloque l’installation directe dans un cadre d’aperçu. Ouvrez l’application dans un nouvel onglet pour l’installer en un geste.',
    pwaOpenTab: 'Ouvrir dans un nouvel onglet'
  }
};
