import '@/global.css';

export type ColorScheme = 'light' | 'dark';

const dark = {
  background: '#070B15',
  glowPrimary: 'rgba(109, 116, 246, 0.20)',
  glowSecondary: 'rgba(45, 212, 191, 0.09)',
  glowTertiary: 'rgba(168, 85, 247, 0.12)',

  surface: 'rgba(255, 255, 255, 0.055)',
  surfaceSolid: 'rgba(21, 28, 48, 0.88)',
  surfaceStrong: 'rgba(255, 255, 255, 0.09)',
  surfaceBorder: 'rgba(255, 255, 255, 0.09)',
  surfaceHighlight: 'rgba(255, 255, 255, 0.09)',
  surfacePressed: 'rgba(255, 255, 255, 0.12)',

  text: '#F3F5FF',
  textSecondary: '#9AA3C0',
  textMuted: '#697091',
  heroNumber: '#C7CEFF',

  primary: '#7C87F8',
  primaryStrong: '#5E6AF0',
  onPrimary: '#FFFFFF',
  primarySoft: 'rgba(124, 135, 248, 0.16)',
  primaryBorder: 'rgba(124, 135, 248, 0.35)',
  gradientFrom: '#6D74F6',
  gradientTo: '#8B5CF6',

  success: '#34D399',
  successSoft: 'rgba(52, 211, 153, 0.14)',
  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.14)',
  warning: '#FBBF24',
  warningSoft: 'rgba(251, 191, 36, 0.15)',
  gold: '#F0B45C',
  goldSoft: 'rgba(240, 180, 92, 0.14)',
  teal: '#2DD4BF',
  tealSoft: 'rgba(45, 212, 191, 0.13)',
  violet: '#A78BFA',
  violetSoft: 'rgba(167, 139, 250, 0.15)',

  inputBg: 'rgba(255, 255, 255, 0.06)',
  divider: 'rgba(255, 255, 255, 0.07)',
  overlay: 'rgba(4, 7, 15, 0.62)',
  tabBarSolid: 'rgba(13, 18, 34, 0.94)',
  chartTrack: 'rgba(255, 255, 255, 0.06)',
};

export type ThemeColors = typeof dark;

const light: ThemeColors = {
  background: '#EFF2FA',
  glowPrimary: 'rgba(109, 116, 246, 0.16)',
  glowSecondary: 'rgba(13, 148, 136, 0.10)',
  glowTertiary: 'rgba(168, 85, 247, 0.10)',

  surface: 'rgba(255, 255, 255, 0.62)',
  surfaceSolid: 'rgba(255, 255, 255, 0.86)',
  surfaceStrong: 'rgba(255, 255, 255, 0.82)',
  surfaceBorder: 'rgba(22, 32, 63, 0.08)',
  surfaceHighlight: 'rgba(255, 255, 255, 0.65)',
  surfacePressed: 'rgba(22, 32, 63, 0.06)',

  text: '#111730',
  textSecondary: '#525C7A',
  textMuted: '#8A92AC',
  heroNumber: '#3A43C4',

  primary: '#5B66E8',
  primaryStrong: '#4A55E0',
  onPrimary: '#FFFFFF',
  primarySoft: 'rgba(91, 102, 232, 0.12)',
  primaryBorder: 'rgba(91, 102, 232, 0.30)',
  gradientFrom: '#5B66E8',
  gradientTo: '#7C4DEF',

  success: '#0EA678',
  successSoft: 'rgba(16, 185, 129, 0.12)',
  danger: '#E5484D',
  dangerSoft: 'rgba(229, 72, 77, 0.10)',
  warning: '#B45309',
  warningSoft: 'rgba(217, 119, 6, 0.12)',
  gold: '#C07F1D',
  goldSoft: 'rgba(217, 142, 40, 0.13)',
  teal: '#0D9488',
  tealSoft: 'rgba(13, 148, 136, 0.11)',
  violet: '#7C3AED',
  violetSoft: 'rgba(139, 92, 246, 0.12)',

  inputBg: 'rgba(255, 255, 255, 0.72)',
  divider: 'rgba(22, 32, 63, 0.08)',
  overlay: 'rgba(15, 23, 42, 0.35)',
  tabBarSolid: 'rgba(255, 255, 255, 0.93)',
  chartTrack: 'rgba(22, 32, 63, 0.06)',
};

export const Colors: Record<ColorScheme, ThemeColors> = { light, dark };

export const FontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  display: 'Sora_600SemiBold',
  displayBold: 'Sora_700Bold',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 36,
} as const;

export const Radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

/** Extra scroll padding so content clears the floating glass tab bar. */
export const TabBarClearance = 118;
