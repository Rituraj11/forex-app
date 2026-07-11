import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

interface ListRowProps {
  left: React.ReactNode;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  chevron?: boolean;
  onPress?: () => void;
  /** render as a plain row (no card chrome) for use inside a GlassCard */
  bare?: boolean;
}

export function ListRow({ left, title, subtitle, right, chevron = false, onPress, bare = false }: ListRowProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: Spacing.md,
          paddingVertical: Spacing.md,
        },
        !bare && {
          backgroundColor: pressed ? colors.surfacePressed : colors.surface,
          borderWidth: 1,
          borderColor: colors.surfaceBorder,
          borderRadius: Radius.lg,
          paddingHorizontal: Spacing.lg,
        },
        bare && pressed && { opacity: 0.7 },
      ]}>
      {left}
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="heading" numberOfLines={1} style={{ fontSize: 14, lineHeight: 19 }}>
          {title}
        </AppText>
        {subtitle && (
          <AppText variant="caption" tone="muted" numberOfLines={1}>
            {subtitle}
          </AppText>
        )}
      </View>
      {right}
      {chevron && <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />}
    </Pressable>
  );
}
