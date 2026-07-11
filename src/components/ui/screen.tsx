import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientBackground } from '@/components/ui/gradient-background';
import { Spacing, TabBarClearance } from '@/constants/theme';

interface ScreenProps {
  children: React.ReactNode;
  /** leave space for the floating tab bar (tab screens) */
  tabScreen?: boolean;
  scroll?: boolean;
  keyboard?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}

export function Screen({
  children,
  tabScreen = false,
  scroll = true,
  keyboard = false,
  contentStyle,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const paddingBottom = tabScreen ? TabBarClearance : Math.max(insets.bottom, Spacing.xl) + Spacing.md;

  const content = scroll ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + Spacing.md, paddingBottom },
        contentStyle,
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  ) : (
    <View
      style={[
        styles.flex,
        styles.content,
        { paddingTop: insets.top + Spacing.md, paddingBottom },
        contentStyle,
      ]}>
      {children}
    </View>
  );

  return (
    <View style={styles.flex}>
      <GradientBackground />
      {keyboard ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.lg,
  },
});
