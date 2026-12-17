export const SKINS_LIGHT = [
  { base: '#EBB79E', shadow: '#D4987C' },
  { base: '#D19575', shadow: '#B67858' },
  { base: '#F2C9B4', shadow: '#DDA88E' },
];

export const SKINS_DARK = [
  { base: '#F0C0A8', shadow: '#D69E82' },
  { base: '#D99F81', shadow: '#BC8062' },
  { base: '#F5CFB9', shadow: '#DFB096' },
];

export const HAIR_LIGHT = [
  { main: '#1E222E', highlight: '#343B4F' },
  { main: '#3D2922', highlight: '#593E34' },
  { main: '#57392D', highlight: '#754F3F' },
];

export const HAIR_DARK = [
  { main: '#59423A', highlight: '#7D6055' },
  { main: '#3D4966', highlight: '#5D6E96' },
  { main: '#785345', highlight: '#9C705F' },
];

export const THEMES = {
  forLightTheme: {
    key: 'forLightTheme',
    suffix: 'dark',
    folder: 'for-light-theme',
    skins: SKINS_LIGHT,
    hairs: HAIR_LIGHT,
    base: {
      uiFrame: '#1E293B',
      uiCard: '#EFF4FB',
      uiCardInner: '#FFFFFF',
      uiShadow: '#DCE6F5',
      uiMuted: '#94A3B8',
      pantsFront: '#27364F',
      pantsBack: '#1A2538',
      pantsAltFront: '#46556E',
      pantsAltBack: '#313D52',
      shirtInner: '#FFFFFF',
      topNeutral: '#E6EEF9',
      topNeutralDeep: '#C9D8EE',
      belt: '#192233',
      shoes: '#1E293B',
      shoesBack: '#131B29',
      shoeSole: '#E2E8F0',
      badgeFg: '#FFFFFF',
    },
    categories: {
      error: {
        accent: '#2563EB',
        accentDeep: '#1D4ED8',
        accentSoft: '#DBEAFE',
        topAccent: '#2563EB',
        topAccentDeep: '#1D4ED8',
      },
      success: {
        accent: '#0284C7',
        accentDeep: '#0369A1',
        accentSoft: '#E0F2FE',
        topAccent: '#0284C7',
        topAccentDeep: '#0369A1',
      },
      info: {
        accent: '#1D6CE0',
        accentDeep: '#1652B0',
        accentSoft: '#DBEAFE',
        topAccent: '#1D6CE0',
        topAccentDeep: '#1652B0',
      },
      warning: {
        accent: '#1E50B5',
        accentDeep: '#163C8A',
        accentSoft: '#DCE7FB',
        topAccent: '#1E50B5',
        topAccentDeep: '#163C8A',
      },
    },
  },
  forDarkTheme: {
    key: 'forDarkTheme',
    suffix: 'light',
    folder: 'for-dark-theme',
    skins: SKINS_DARK,
    hairs: HAIR_DARK,
    base: {
      uiFrame: '#3B4A6B',
      uiCard: '#222B3F',
      uiCardInner: '#171E2E',
      uiShadow: '#1B2335',
      uiMuted: '#7B8EB2',
      pantsFront: '#6278A1',
      pantsBack: '#475A7D',
      pantsAltFront: '#7B8CA8',
      pantsAltBack: '#5A6982',
      shirtInner: '#F1F5FB',
      topNeutral: '#DCE6F5',
      topNeutralDeep: '#B1C3DF',
      belt: '#2E3A54',
      shoes: '#CFD9EC',
      shoesBack: '#99A8C4',
      shoeSole: '#485775',
      badgeFg: '#0F172A',
    },
    categories: {
      error: {
        accent: '#60A5FA',
        accentDeep: '#3B82F6',
        accentSoft: '#1D3152',
        topAccent: '#5B9CF5',
        topAccentDeep: '#3B7CE0',
      },
      success: {
        accent: '#38BDF8',
        accentDeep: '#0EA5E9',
        accentSoft: '#15344A',
        topAccent: '#38B6EE',
        topAccentDeep: '#1692CC',
      },
      info: {
        accent: '#68ACFF',
        accentDeep: '#3E84E8',
        accentSoft: '#1C3254',
        topAccent: '#63A5FA',
        topAccentDeep: '#3D7FE0',
      },
      warning: {
        accent: '#76B2FF',
        accentDeep: '#4B89E6',
        accentSoft: '#1F3354',
        topAccent: '#6FA9F5',
        topAccentDeep: '#4A82D6',
      },
    },
  },
};

export function resolvePalette(themeKey, category) {
  const theme = THEMES[themeKey];
  if (!theme) throw new Error(`Unknown theme: ${themeKey}`);
  const cat = theme.categories[category];
  if (!cat) throw new Error(`Unknown category: ${category}`);
  return {
    themeKey,
    category,
    skins: theme.skins,
    hairs: theme.hairs,
    ...theme.base,
    ...cat,
  };
}
