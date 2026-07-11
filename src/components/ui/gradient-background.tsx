import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/context/theme-context';

/**
 * Ambient screen background: base color plus soft color glows in the
 * corners, which the glass surfaces pick up through blur/translucency.
 */
export function GradientBackground() {
  const { colors } = useTheme();
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]} pointerEvents="none">
      <View style={[styles.blob, { top: -160, right: -120, backgroundColor: colors.glowPrimary }]} />
      <View style={[styles.blobSmall, { top: 260, left: -150, backgroundColor: colors.glowTertiary }]} />
      <View style={[styles.blob, { bottom: -200, left: -80, backgroundColor: colors.glowSecondary }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  blob: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
  },
  blobSmall: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
  },
});
