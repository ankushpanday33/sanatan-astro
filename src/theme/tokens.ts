import { Platform, ViewStyle } from 'react-native';

export const colors = {
  // Surfaces
  canvas: '#FAF8F5',
  surface: '#FFFFFF',
  surfaceMuted: '#F4F2EE',
  surfaceSubtle: '#F9F8F6',

  // Brand
  primary: '#EA580C',
  primaryHover: '#C2410C',
  primarySoft: '#FFF7ED',
  primaryBorder: '#FED7AA',
  gold: '#D97706',
  goldSoft: '#FEF3C7',
  goldBorder: '#FDE68A',

  // Text
  ink: '#18181B',
  inkSecondary: '#52525B',
  inkMuted: '#71717A',
  inkInverse: '#FFFFFF',

  // Borders
  border: '#E7E5E4',
  borderSubtle: '#F1EFEA',

  // Semantic
  success: '#15803D',
  successSoft: '#F0FDF4',
  successBorder: '#BBF7D0',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  dangerBorder: '#FECACA',
  info: '#0369A1',
  infoSoft: '#F0F9FF',
  infoBorder: '#BAE6FD',
  purple: '#6D28D9',
  purpleSoft: '#F5F3FF',
  purpleBorder: '#DDD6FE',
  rose: '#BE185D',
  roseSoft: '#FDF2F8',
  roseBorder: '#FBCFE8',

  // Dark / Feature surfaces
  obsidian: '#18181B',
  indigoDeep: '#1E1B4B',
  tealDeep: '#0F766E',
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

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  display: { fontSize: 28, fontWeight: '800' as const, letterSpacing: -0.6 },
  h1: { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.4 },
  h2: { fontSize: 17, fontWeight: '700' as const, letterSpacing: -0.2 },
  h3: { fontSize: 15, fontWeight: '700' as const, letterSpacing: -0.1 },
  body: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  bodyMedium: { fontSize: 14, fontWeight: '600' as const, lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '500' as const, lineHeight: 16 },
  micro: { fontSize: 11, fontWeight: '600' as const, letterSpacing: 0.2 },
} as const;

export const shadows: Record<'card' | 'elevated', ViewStyle> = {
  card: Platform.select({
    ios: {
      shadowColor: '#18181B',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 4,
    },
    android: { elevation: 1 },
    default: {},
  }) as ViewStyle,
  elevated: Platform.select({
    ios: {
      shadowColor: '#18181B',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
    android: { elevation: 4 },
    default: {},
  }) as ViewStyle,
};
