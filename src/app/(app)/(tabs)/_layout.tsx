import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FontFamily, Radius } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';

const CAN_BLUR = Platform.OS !== 'android';

function GlassTabBackground() {
  const { colors, scheme } = useTheme();
  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        {
          borderRadius: Radius.xl,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: colors.surfaceBorder,
          backgroundColor: CAN_BLUR ? colors.surfaceStrong : colors.tabBarSolid,
        },
      ]}>
      {CAN_BLUR && (
        <BlurView
          intensity={40}
          tint={scheme === 'dark' ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
      )}
    </View>
  );
}

function tabIcon(outline: keyof typeof Ionicons.glyphMap, filled: keyof typeof Ionicons.glyphMap) {
  return ({ color, focused }: { color: ColorValue; focused: boolean }) => (
    <Ionicons name={focused ? filled : outline} size={21} color={color} />
  );
}

export default function TabsLayout() {
  const { colors } = useTheme();
  const { isSuperAdmin } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: Math.max(insets.bottom, 14),
          height: 66,
          borderRadius: Radius.xl,
          borderTopWidth: 0,
          backgroundColor: 'transparent',
          elevation: 0,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontFamily: FontFamily.medium,
          fontSize: 11,
          paddingBottom: 2,
        },
        tabBarBackground: () => <GlassTabBackground />,
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: tabIcon('home-outline', 'home') }}
      />
      <Tabs.Screen
        name="earnings"
        options={{ title: 'Earnings', tabBarIcon: tabIcon('stats-chart-outline', 'stats-chart') }}
      />
      <Tabs.Screen
        name="referrals"
        options={{ title: 'Referrals', tabBarIcon: tabIcon('people-outline', 'people') }}
      />
      <Tabs.Screen
        name="manage"
        options={{
          title: 'Manage',
          tabBarIcon: tabIcon('shield-outline', 'shield'),
          href: isSuperAdmin ? undefined : null,
        }}
      />
    </Tabs>
  );
}
