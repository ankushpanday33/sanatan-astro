import { Platform, TextStyle, ViewStyle } from 'react-native';

// Warm, hand-made palette: paper, saffron, haldi, sindoor, peacock.
// Avoid adding stock Tailwind hues here; every screen should pull from this set.
export const colors = {
  // Surfaces
  canvas: '#F7F1E6',
  surface: '#FFFDF8',
  surfaceMuted: '#F2EADC',
  surfaceSubtle: '#FAF5EC',

  // Brand
  primary: '#C8531A',
  primaryHover: '#A4421A',
  primarySoft: '#FBEFE2',
  primaryBorder: '#EFC9A4',
  gold: '#B5761A',
  goldSoft: '#F7EDD3',
  goldBorder: '#EBD597',

  // Text
  ink: '#2A211B',
  inkSecondary: '#5B4E44',
  inkMuted: '#7A6B5E',
  inkInverse: '#FFFDF8',

  // Borders
  border: '#E8DECD',
  borderSubtle: '#EFE6D6',

  // Semantic
  success: '#3B6E45',
  successSoft: '#E7EFE1',
  successBorder: '#C5D8BD',
  danger: '#B3341F',
  dangerSoft: '#F7E4DD',
  dangerBorder: '#EBC1B4',
  info: '#245E6A',
  infoSoft: '#E2EDEC',
  infoBorder: '#BCD5D3',
  purple: '#6B3550',
  purpleSoft: '#F1E5EA',
  purpleBorder: '#D9C1CC',
  rose: '#A23B4A',
  roseSoft: '#F5E3E2',
  roseBorder: '#E9C3C0',

  // Dark / Feature surfaces
  obsidian: '#2A211B',
  indigoDeep: '#3B1F1A',
  tealDeep: '#2F6B63',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

// Tighter corners read as printed and crafted, not as a generic app kit.
export const radii = {
  sm: 6,
  md: 10,
  lg: 14,
  pill: 999,
} as const;

// Serif for headings gives the app a voice; body stays on the system sans.
export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' }) as string,
} as const;

export const typography: Record<
  'display' | 'h1' | 'h2' | 'h3' | 'body' | 'bodyMedium' | 'caption' | 'micro' | 'eyebrow',
  TextStyle
> = {
  display: { fontFamily: fonts.serif, fontSize: 28, fontWeight: '600', letterSpacing: -0.3, lineHeight: 34 },
  h1: { fontFamily: fonts.serif, fontSize: 22, fontWeight: '600', letterSpacing: -0.2, lineHeight: 28 },
  h2: { fontFamily: fonts.serif, fontSize: 19, fontWeight: '600', letterSpacing: -0.1, lineHeight: 24 },
  h3: { fontSize: 15, fontWeight: '600', lineHeight: 20 },
  body: { fontSize: 14, fontWeight: '400', lineHeight: 21 },
  bodyMedium: { fontSize: 14, fontWeight: '500', lineHeight: 21 },
  caption: { fontSize: 12.5, fontWeight: '400', lineHeight: 17 },
  micro: { fontSize: 11, fontWeight: '500', letterSpacing: 0.2 },
  // Small uppercase label above a heading, like a magazine kicker.
  eyebrow: { fontSize: 10.5, fontWeight: '600', letterSpacing: 1.4, textTransform: 'uppercase' },
};

export const shadows: Record<'card' | 'elevated', ViewStyle> = {
  // Cards rely on a hairline border, not a floating shadow.
  card: {},
  elevated: Platform.select({
    ios: {
      shadowColor: '#2A211B',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
    },
    android: { elevation: 6 },
    default: {},
  }) as ViewStyle,
};
