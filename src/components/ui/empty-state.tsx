import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
}

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xxl }}>
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 20,
          backgroundColor: colors.surfaceStrong,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: Spacing.xs,
        }}>
        <Ionicons name={icon} size={26} color={colors.textMuted} />
      </View>
      <AppText variant="heading">{title}</AppText>
      {message && (
        <AppText variant="caption" tone="muted" style={{ textAlign: 'center', maxWidth: 260 }}>
          {message}
        </AppText>
      )}
    </View>
  );
}
