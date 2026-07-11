import { Text, type StyleProp, type TextProps, type TextStyle } from 'react-native';

import { FontFamily } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

type Variant =
  | 'display' // big Sora numbers
  | 'title' // screen titles
  | 'heading' // card/section headings
  | 'body'
  | 'label' // small semibold
  | 'caption'; // small muted

type Tone = 'default' | 'secondary' | 'muted' | 'primary' | 'success' | 'danger' | 'gold' | 'hero' | 'inverse';

interface AppTextProps extends TextProps {
  variant?: Variant;
  tone?: Tone;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  style?: StyleProp<TextStyle>;
}

const VARIANT_STYLES: Record<Variant, TextStyle> = {
  display: { fontFamily: FontFamily.displayBold, fontSize: 34, lineHeight: 42 },
  title: { fontFamily: FontFamily.display, fontSize: 22, lineHeight: 28 },
  heading: { fontFamily: FontFamily.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: FontFamily.regular, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: FontFamily.semibold, fontSize: 13, lineHeight: 18 },
  caption: { fontFamily: FontFamily.medium, fontSize: 12, lineHeight: 16 },
};

const WEIGHT_FAMILY = {
  regular: FontFamily.regular,
  medium: FontFamily.medium,
  semibold: FontFamily.semibold,
  bold: FontFamily.bold,
} as const;

export function AppText({ variant = 'body', tone = 'default', weight, style, ...rest }: AppTextProps) {
  const { colors } = useTheme();
  const toneColor: Record<Tone, string> = {
    default: colors.text,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    primary: colors.primary,
    success: colors.success,
    danger: colors.danger,
    gold: colors.gold,
    hero: colors.heroNumber,
    inverse: colors.onPrimary,
  };
  return (
    <Text
      {...rest}
      style={[
        VARIANT_STYLES[variant],
        { color: toneColor[tone] },
        weight && { fontFamily: WEIGHT_FAMILY[weight] },
        style,
      ]}
    />
  );
}
