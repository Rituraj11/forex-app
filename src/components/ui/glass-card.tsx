import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

interface GlassCardProps {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  radius?: number;
  padded?: boolean;
  intensity?: number;
  /** stronger fill for cards that must stand out (hero cards) */
  strong?: boolean;
}

// BlurView on Android now requires a BlurTargetView pipeline, so Android
// falls back to a translucent solid fill that reads the same.
const CAN_BLUR = Platform.OS !== 'android';

export function GlassCard({
  children,
  style,
  contentStyle,
  radius = Radius.xl,
  padded = true,
  intensity = 28,
  strong = false,
}: GlassCardProps) {
  const { colors, scheme } = useTheme();
  const fill = CAN_BLUR ? (strong ? colors.surfaceStrong : colors.surface) : colors.surfaceSolid;

  return (
    <View
      style={[
        {
          borderRadius: radius,
          borderWidth: 1,
          borderColor: colors.surfaceBorder,
          backgroundColor: fill,
          overflow: 'hidden',
        },
        style,
      ]}>
      {CAN_BLUR && (
        <BlurView
          intensity={intensity}
          tint={scheme === 'dark' ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
      )}
      <LinearGradient
        colors={[colors.surfaceHighlight, 'transparent']}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={[StyleSheet.absoluteFill, { opacity: 0.55 }]}
        pointerEvents="none"
      />
      <View style={[padded && { padding: Spacing.xl }, contentStyle]}>{children}</View>
    </View>
  );
}
