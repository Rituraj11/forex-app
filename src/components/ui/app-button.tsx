import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

type Variant = 'primary' | 'glass' | 'ghost' | 'danger';

interface AppButtonProps {
  label: string;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function AppButton({
  label,
  onPress,
  icon,
  variant = 'primary',
  disabled = false,
  loading = false,
  small = false,
  style,
}: AppButtonProps) {
  const { colors } = useTheme();
  const blocked = disabled || loading;

  const height = small ? 40 : 52;
  const textTone = variant === 'primary' ? 'inverse' : variant === 'danger' ? 'danger' : 'default';
  const iconColor =
    variant === 'primary' ? colors.onPrimary : variant === 'danger' ? colors.danger : colors.text;

  const inner = (
    <View style={[styles.row, { height }]}>
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <>
          {icon && <Ionicons name={icon} size={small ? 16 : 18} color={iconColor} />}
          <AppText variant={small ? 'label' : 'heading'} tone={textTone}>
            {label}
          </AppText>
        </>
      )}
    </View>
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={blocked}
      style={({ pressed }) => [
        { borderRadius: Radius.lg, overflow: 'hidden', opacity: blocked ? 0.55 : pressed ? 0.85 : 1 },
        variant === 'glass' && {
          backgroundColor: colors.surfaceStrong,
          borderWidth: 1,
          borderColor: colors.surfaceBorder,
        },
        variant === 'ghost' && { backgroundColor: 'transparent' },
        variant === 'danger' && {
          backgroundColor: colors.dangerSoft,
          borderWidth: 1,
          borderColor: colors.danger + '40',
        },
        style,
      ]}>
      {variant === 'primary' ? (
        <LinearGradient
          colors={[colors.gradientFrom, colors.gradientTo]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}>
          {inner}
        </LinearGradient>
      ) : (
        inner
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
  },
});
