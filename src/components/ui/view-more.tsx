import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { useTheme } from '@/context/theme-context';

interface ViewMoreProps {
  onPress: () => void;
  remaining?: number;
  /** draw a divider above (for use as the last row inside a GlassCard) */
  divider?: boolean;
}

export function ViewMore({ onPress, remaining, divider = false }: ViewMoreProps) {
  const { colors } = useTheme();
  return (
    <View>
      {divider && <View style={{ height: 1, backgroundColor: colors.divider }} />}
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            paddingVertical: 13,
          },
          pressed && { opacity: 0.6 },
        ]}>
        <AppText variant="label" tone="primary">
          View more
        </AppText>
        {remaining != null && remaining > 0 && (
          <AppText variant="caption" tone="muted">
            ({remaining})
          </AppText>
        )}
        <Ionicons name="chevron-down" size={14} color={colors.primary} />
      </Pressable>
    </View>
  );
}
