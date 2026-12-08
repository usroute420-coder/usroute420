export interface StateTheme {
  primary: string;         // Primary brand hex
  secondary: string;       // Secondary accent hex
  accent: string;          // Highlight hex
  darkBg: string;          // Hero dark gradient start
  lightBg: string;         // Light section background
  bannerGradient: string;  // CSS linear-gradient
  badgeBg: string;
  badgeText: string;
  buttonBg: string;
  buttonHover: string;
  buttonText: string;
  borderAccent: string;
  stateNickname: string;
  stateMotto: string;
  actName: string;
  feeInfo: string;
  consumptionRule: string;
}

export const STATE_THEMES: Record<string, StateTheme> = {
  // Pennsylvania - Commonwealth Navy & Keystone Gold
  PA: {
    primary: '#0c2340',
    secondary: '#ffc72c',
    accent: '#1e3a8a',
    darkBg: '#09182b',
    lightBg: '#fefce8',
    bannerGradient: 'linear-gradient(135deg, #09182b 0%, #0c2340 50%, #1e3a8a 100%)',
    badgeBg: '#ffc72c',
    badgeText: '#0c2340',
    buttonBg: '#ffc72c',
    buttonHover: '#f59e0b',
    buttonText: '#0c2340',
    borderAccent: '#ffc72c',
    stateNickname: 'The Keystone State',
    stateMotto: 'Virtue, Liberty, and Independence',
    actName: 'Pennsylvania Medical Marijuana Act 16',
    feeInfo: '$50 annual patient card fee ($0 with Medicaid, SNAP, WIC, or SSI hardship)',
    consumptionRule: 'Combustion (smoking by flame) is illegal by statute. Dry herb flower must be vaporized.'
  },

  // California - Redwood Evergreen & Poppy Gold / Old Glory Red
  CA: {
    primary: '#14532d',
    secondary: '#d97706',
    accent: '#b91c1c',
    darkBg: '#052e16',
    lightBg: '#f0fdf4',
    bannerGradient: 'linear-gradient(135deg, #052e16 0%, #14532d 50%, #1f2937 100%)',
    badgeBg: '#f59e0b',
    badgeText: '#052e16',
    buttonBg: '#d97706',
    buttonHover: '#b45309',
    buttonText: '#ffffff',
    borderAccent: '#f59e0b',
    stateNickname: 'The Golden State',
    stateMotto: 'Eureka (I have found it)',
    actName: 'Proposition 64 (AUMA) & Prop 215 (Compassionate Use)',
    feeInfo: 'No state registration required for adult-use (21+). Optional Medical MMIC ~$100 for sales tax exemption.',
    consumptionRule: 'Smoking and vaporizing permitted in private residences or licensed consumption lounges.'
  },

  // New York - Empire Navy & Excelsior Gold
  NY: {
    primary: '#002d62',
    secondary: '#f59e0b',
    accent: '#1e3a8a',
    darkBg: '#001a38',
    lightBg: '#eff6ff',
    bannerGradient: 'linear-gradient(135deg, #001a38 0%, #002d62 55%, #1e3a8a 100%)',
    badgeBg: '#f59e0b',
    badgeText: '#001a38',
    buttonBg: '#f59e0b',
    buttonHover: '#d97706',
    buttonText: '#001a38',
    borderAccent: '#f59e0b',
    stateNickname: 'The Empire State',
    stateMotto: 'Excelsior (Ever Upward)',
    actName: 'Marihuana Regulation and Taxation Act (MRTA)',
    feeInfo: '$0 state registry fee (New York waived the patient card fee permanently).',
    consumptionRule: 'Legal to consume wherever tobacco smoking is permitted, except in motor vehicles or private property where restricted.'
  },

  // Ohio - Buckeye Scarlet & Navy Blue
  OH: {
    primary: '#ba0c2f',
    secondary: '#00274c',
    accent: '#dc2626',
    darkBg: '#1f1315',
    lightBg: '#fef2f2',
    bannerGradient: 'linear-gradient(135deg, #1f1315 0%, #ba0c2f 50%, #00274c 100%)',
    badgeBg: '#ffffff',
    badgeText: '#ba0c2f',
    buttonBg: '#ba0c2f',
    buttonHover: '#991b1b',
    buttonText: '#ffffff',
    borderAccent: '#ffffff',
    stateNickname: 'The Buckeye State',
    stateMotto: 'With God, all things are possible',
    actName: 'Ohio Initiated Statute 2 & Chapter 3780 (Adult-Use & Medical)',
    feeInfo: 'Ohio eliminated the patient registration fee in 2024 ($0 state card fee).',
    consumptionRule: 'Smoking combusted flower remains prohibited under medical rules; adult-use permitted on private property.'
  },

  // Florida - Sunshine Orange & Atlantic Teal / Crimson
  FL: {
    primary: '#ea580c',
    secondary: '#0f766e',
    accent: '#b91c1c',
    darkBg: '#18181b',
    lightBg: '#fff7ed',
    bannerGradient: 'linear-gradient(135deg, #1c1917 0%, #ea580c 45%, #0f766e 100%)',
    badgeBg: '#ffedd5',
    badgeText: '#9a3412',
    buttonBg: '#ea580c',
    buttonHover: '#c2410c',
    buttonText: '#ffffff',
    borderAccent: '#ea580c',
    stateNickname: 'The Sunshine State',
    stateMotto: 'In God We Trust',
    actName: 'Florida Amendment 2 & Fla. Stat. § 381.986',
    feeInfo: '$75 annual state card fee to Florida Department of Health OMMU.',
    consumptionRule: 'Smokable flower requires a physician smoking recommendation. Ingestion in public or vehicles is prohibited.'
  },

  // Texas - Lone Star Navy & Crimson Red
  TX: {
    primary: '#002868',
    secondary: '#bf0a30',
    accent: '#ffffff',
    darkBg: '#03112c',
    lightBg: '#eff6ff',
    bannerGradient: 'linear-gradient(135deg, #03112c 0%, #002868 55%, #bf0a30 100%)',
    badgeBg: '#bf0a30',
    badgeText: '#ffffff',
    buttonBg: '#bf0a30',
    buttonHover: '#991b1b',
    buttonText: '#ffffff',
    borderAccent: '#bf0a30',
    stateNickname: 'The Lone Star State',
    stateMotto: 'Friendship',
    actName: 'Texas Compassionate Use Act (TCUP)',
    feeInfo: '$0 state registry fee (registration managed directly by certifying CUP doctor in CURT system).',
    consumptionRule: 'Only low-THC (up to 1% THC by weight) non-smokable formulations permitted (tinctures, gummies, topicals).'
  },

  // Colorado - Rocky Mountain Cerulean & Sunshine Gold
  CO: {
    primary: '#002868',
    secondary: '#ffd700',
    accent: '#c8102e',
    darkBg: '#051b3d',
    lightBg: '#fefce8',
    bannerGradient: 'linear-gradient(135deg, #051b3d 0%, #002868 50%, #ffd700 100%)',
    badgeBg: '#ffd700',
    badgeText: '#002868',
    buttonBg: '#ffd700',
    buttonHover: '#eab308',
    buttonText: '#002868',
    borderAccent: '#ffd700',
    stateNickname: 'The Centennial State',
    stateMotto: 'Nil sine numine (Nothing without providence)',
    actName: 'Colorado Amendment 64 (Adult Use) & Amendment 20 (Medical)',
    feeInfo: '$29.50 state fee for medical cannabis registry card.',
    consumptionRule: 'Adult-use 21+ and medical allowed in private residences. Public consumption is subject to municipal fines.'
  },

  // Michigan - Great Lakes Navy & Maize Gold
  MI: {
    primary: '#00274c',
    secondary: '#ffcb05',
    accent: '#0d9488',
    darkBg: '#031326',
    lightBg: '#fefce8',
    bannerGradient: 'linear-gradient(135deg, #031326 0%, #00274c 55%, #ffcb05 100%)',
    badgeBg: '#ffcb05',
    badgeText: '#00274c',
    buttonBg: '#ffcb05',
    buttonHover: '#eab308',
    buttonText: '#00274c',
    borderAccent: '#ffcb05',
    stateNickname: 'The Great Lakes State',
    stateMotto: 'Si quaeris peninsulam amoenam circumspice',
    actName: 'Michigan Regulation and Taxation of Marihuana Act (MRTMA)',
    feeInfo: '$40 state fee for 2-year Michigan Medical Marijuana Program (MMMP) card.',
    consumptionRule: 'Adults 21+ may possess up to 2.5 oz on person, up to 10 oz in home, and cultivate 12 plants.'
  },

  // Illinois - Prairie Navy & Cardinal Red / Harvest Amber
  IL: {
    primary: '#0f2d59',
    secondary: '#b91c1c',
    accent: '#d97706',
    darkBg: '#051326',
    lightBg: '#eff6ff',
    bannerGradient: 'linear-gradient(135deg, #051326 0%, #0f2d59 50%, #b91c1c 100%)',
    badgeBg: '#b91c1c',
    badgeText: '#ffffff',
    buttonBg: '#b91c1c',
    buttonHover: '#991b1b',
    buttonText: '#ffffff',
    borderAccent: '#b91c1c',
    stateNickname: 'The Land of Lincoln',
    stateMotto: 'State Sovereignty, National Union',
    actName: 'Illinois Cannabis Regulation and Tax Act (CRTA)',
    feeInfo: '$50 (1 yr), $100 (2 yr), or $125 (3 yr) for medical registry card; adult-use requires no card.',
    consumptionRule: 'Allowed in private homes and licensed hospitality venues. Public consumption in parks or sidewalks is strictly prohibited.'
  },

  // New Jersey - Jersey Buff & Deep Navy Blue
  NJ: {
    primary: '#224263',
    secondary: '#c59b27',
    accent: '#b91c1c',
    darkBg: '#0f1f30',
    lightBg: '#fefce8',
    bannerGradient: 'linear-gradient(135deg, #0f1f30 0%, #224263 50%, #c59b27 100%)',
    badgeBg: '#c59b27',
    badgeText: '#0f1f30',
    buttonBg: '#c59b27',
    buttonHover: '#b45309',
    buttonText: '#0f1f30',
    borderAccent: '#c59b27',
    stateNickname: 'The Garden State',
    stateMotto: 'Liberty and Prosperity',
    actName: 'New Jersey Cannabis Regulatory, Enforcement Assistance, and Marketplace Modernization (CREAMM) Act',
    feeInfo: '$10 for standard digital medical card, $0 for low-income seniors and veterans.',
    consumptionRule: 'Adults 21+ may purchase up to 1 oz equivalent. Home cultivation remains illegal under state statute.'
  },

  // Washington - Evergreen Forest & Apple Gold
  WA: {
    primary: '#0b4f35',
    secondary: '#d97706',
    accent: '#0284c7',
    darkBg: '#032619',
    lightBg: '#f0fdf4',
    bannerGradient: 'linear-gradient(135deg, #032619 0%, #0b4f35 55%, #1f2937 100%)',
    badgeBg: '#d97706',
    badgeText: '#ffffff',
    buttonBg: '#d97706',
    buttonHover: '#b45309',
    buttonText: '#ffffff',
    borderAccent: '#d97706',
    stateNickname: 'The Evergreen State',
    stateMotto: 'Al-ki (By and by)',
    actName: 'Washington Initiative 502 (I-502)',
    feeInfo: '$1 state recognition card fee at retail stores (card exempts patients from state sales tax).',
    consumptionRule: 'Personal home cultivation is permitted only for entered medical cardholders (up to 4-15 plants).'
  },

  // Oregon - Beaver Navy & Oregon Gold
  OR: {
    primary: '#002f6c',
    secondary: '#eaaa00',
    accent: '#047857',
    darkBg: '#011636',
    lightBg: '#fefce8',
    bannerGradient: 'linear-gradient(135deg, #011636 0%, #002f6c 50%, #eaaa00 100%)',
    badgeBg: '#eaaa00',
    badgeText: '#002f6c',
    buttonBg: '#eaaa00',
    buttonHover: '#ca8a04',
    buttonText: '#002f6c',
    borderAccent: '#eaaa00',
    stateNickname: 'The Beaver State',
    stateMotto: 'Alis volat propriis (She flies with her own wings)',
    actName: 'Oregon Measure 91 (Adult Use) & OMMP (Medical)',
    feeInfo: '$200 standard OMMP medical fee ($20 for SNAP, $0 for SSI and veterans).',
    consumptionRule: 'Adults 21+ may possess up to 2 oz in public, 8 oz in home, and grow 4 plants.'
  },

  // Arizona - Copper, Desert Navy & Sunset Crimson
  AZ: {
    primary: '#c84a24',
    secondary: '#0c2340',
    accent: '#ba0c2f',
    darkBg: '#210c05',
    lightBg: '#fff7ed',
    bannerGradient: 'linear-gradient(135deg, #210c05 0%, #c84a24 45%, #0c2340 100%)',
    badgeBg: '#fed7aa',
    badgeText: '#7c2d12',
    buttonBg: '#c84a24',
    buttonHover: '#9a3412',
    buttonText: '#ffffff',
    borderAccent: '#c84a24',
    stateNickname: 'The Grand Canyon State',
    stateMotto: 'Ditat Deus (God Enriches)',
    actName: 'Arizona Proposition 207 (Smart and Safe Act)',
    feeInfo: '$150 biennial medical card fee ($75 for SNAP recipients). Adult-use 21+ requires no card.',
    consumptionRule: 'Public consumption is a petty offense. Adult use permitted in enclosed private residences.'
  },

  // Nevada - Silver State Cobalt & Desert Sage
  NV: {
    primary: '#1e3a8a',
    secondary: '#71717a',
    accent: '#0d9488',
    darkBg: '#091533',
    lightBg: '#f4f4f5',
    bannerGradient: 'linear-gradient(135deg, #091533 0%, #1e3a8a 50%, #71717a 100%)',
    badgeBg: '#e4e4e7',
    badgeText: '#18181b',
    buttonBg: '#1e3a8a',
    buttonHover: '#172554',
    buttonText: '#ffffff',
    borderAccent: '#71717a',
    stateNickname: 'The Silver State',
    stateMotto: 'All for Our Country',
    actName: 'Nevada Question 2 (Regulation and Taxation of Marijuana Act)',
    feeInfo: '$50 for 1-year medical card, $100 for 2-year card.',
    consumptionRule: 'Consumption prohibited in casino hotels and public streets; allowed in licensed cannabis consumption lounges.'
  },

  // Massachusetts - Bay State Navy & Cranberry
  MA: {
    primary: '#1e3a8a',
    secondary: '#831843',
    accent: '#f59e0b',
    darkBg: '#0b1633',
    lightBg: '#fdf2f8',
    bannerGradient: 'linear-gradient(135deg, #0b1633 0%, #1e3a8a 50%, #831843 100%)',
    badgeBg: '#fce7f3',
    badgeText: '#831843',
    buttonBg: '#831843',
    buttonHover: '#701a75',
    buttonText: '#ffffff',
    borderAccent: '#831843',
    stateNickname: 'The Bay State',
    stateMotto: 'Ense petit placidam sub libertate quietem',
    actName: 'Massachusetts Question 4 & Chapter 94G',
    feeInfo: '$0 state fee (Massachusetts eliminated the $50 patient registration fee).',
    consumptionRule: 'Smoking or vaping is prohibited in public places or where tobacco smoking is prohibited.'
  },

  // Maryland - Lord Baltimore Gold, Crossland Red & Calumet Black
  MD: {
    primary: '#000000',
    secondary: '#eaaa00',
    accent: '#ba0c2f',
    darkBg: '#111827',
    lightBg: '#fefce8',
    bannerGradient: 'linear-gradient(135deg, #000000 0%, #ba0c2f 40%, #eaaa00 100%)',
    badgeBg: '#eaaa00',
    badgeText: '#000000',
    buttonBg: '#ba0c2f',
    buttonHover: '#991b1b',
    buttonText: '#ffffff',
    borderAccent: '#eaaa00',
    stateNickname: 'The Old Line State',
    stateMotto: 'Fatti maschii, parole femine (Strong deeds, gentle words)',
    actName: 'Maryland Cannabis Reform Act (HB 556 / SB 516)',
    feeInfo: '$25 state registration fee for medical patients.',
    consumptionRule: 'Smoking on federal land or property (common in MD/DC corridors) is strictly prosecuted under federal law.'
  },

  // Minnesota - North Star Blue & Loons Teal
  MN: {
    primary: '#0c2340',
    secondary: '#0d9488',
    accent: '#facc15',
    darkBg: '#041121',
    lightBg: '#f0fdfa',
    bannerGradient: 'linear-gradient(135deg, #041121 0%, #0c2340 50%, #0d9488 100%)',
    badgeBg: '#ccfbf1',
    badgeText: '#115e59',
    buttonBg: '#0d9488',
    buttonHover: '#0f766e',
    buttonText: '#ffffff',
    borderAccent: '#0d9488',
    stateNickname: 'The North Star State',
    stateMotto: 'L\'Étoile du Nord (The Star of the North)',
    actName: 'Minnesota Chapter 342 (Office of Cannabis Management)',
    feeInfo: '$0 state fee (medical enrollment fee permanently eliminated).',
    consumptionRule: 'Adults 21+ may cultivate up to 8 plants (4 mature) and possess up to 2 lbs at home.'
  },

  // Missouri - Show-Me Navy & French Red
  MO: {
    primary: '#002868',
    secondary: '#c8102e',
    accent: '#ffffff',
    darkBg: '#04122d',
    lightBg: '#fef2f2',
    bannerGradient: 'linear-gradient(135deg, #04122d 0%, #002868 50%, #c8102e 100%)',
    badgeBg: '#c8102e',
    badgeText: '#ffffff',
    buttonBg: '#c8102e',
    buttonHover: '#991b1b',
    buttonText: '#ffffff',
    borderAccent: '#c8102e',
    stateNickname: 'The Show-Me State',
    stateMotto: 'Salus populi suprema lex esto',
    actName: 'Missouri Amendment 3 (Adult Use & Medical)',
    feeInfo: '$25 for 3-year medical patient card; optional $100 home cultivation permit.',
    consumptionRule: 'Patients may purchase up to 6 oz per 30-day period. Public consumption remains prohibited.'
  },

  // Virginia - Dominion Navy & Cardinal Crimson
  VA: {
    primary: '#002f6c',
    secondary: '#b91c1c',
    accent: '#facc15',
    darkBg: '#021633',
    lightBg: '#f8fafc',
    bannerGradient: 'linear-gradient(135deg, #021633 0%, #002f6c 55%, #b91c1c 100%)',
    badgeBg: '#b91c1c',
    badgeText: '#ffffff',
    buttonBg: '#002f6c',
    buttonHover: '#001c40',
    buttonText: '#ffffff',
    borderAccent: '#facc15',
    stateNickname: 'The Old Dominion',
    stateMotto: 'Sic semper tyrannis (Thus always to tyrants)',
    actName: 'Virginia Code § 4.1-1100 et seq.',
    feeInfo: '$0 state card required (physician written certification alone grants dispensary access).',
    consumptionRule: 'Adults 21+ may grow 4 plants per household; commercial adult-use sales pending legislative authorization.'
  },

  // District of Columbia - Federal Navy & Capital Red
  DC: {
    primary: '#002868',
    secondary: '#ba0c2f',
    accent: '#ffffff',
    darkBg: '#03112c',
    lightBg: '#eff6ff',
    bannerGradient: 'linear-gradient(135deg, #03112c 0%, #002868 50%, #ba0c2f 100%)',
    badgeBg: '#ba0c2f',
    badgeText: '#ffffff',
    buttonBg: '#ba0c2f',
    buttonHover: '#991b1b',
    buttonText: '#ffffff',
    borderAccent: '#ba0c2f',
    stateNickname: 'The Nation\'s Capital',
    stateMotto: 'Justitia Omnibus (Justice for All)',
    actName: 'DC Medical Cannabis Amendment Act & Initiative 71',
    feeInfo: '$0 state fee (self-certification allowed for DC residents 21+ without physician sign-off).',
    consumptionRule: 'Possession on federal land (National Mall, federal parks, military bases) is strictly illegal and subject to arrest.'
  }
};

export const getFallbackStateTheme = (stateName: string): StateTheme => ({
  primary: '#1e3a8a',
  secondary: '#dc2626',
  accent: '#f59e0b',
  darkBg: '#0f172a',
  lightBg: '#f8fafc',
  bannerGradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #dc2626 100%)',
  badgeBg: '#dc2626',
  badgeText: '#ffffff',
  buttonBg: '#dc2626',
  buttonHover: '#b91c1c',
  buttonText: '#ffffff',
  borderAccent: '#dc2626',
  stateNickname: `${stateName} State Guide`,
  stateMotto: 'Patient Health & Regulatory Compliance',
  actName: `${stateName} Cannabis Statutes`,
  feeInfo: 'Consult state health department for patient registration guidelines.',
  consumptionRule: 'Consumption restricted to private property. Never transport across state borders.'
});

export const getStateTheme = (stateId: string, stateName: string): StateTheme => {
  return STATE_THEMES[stateId.toUpperCase()] || getFallbackStateTheme(stateName);
};
