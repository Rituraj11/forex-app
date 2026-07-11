import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AvatarMenu } from '@/components/avatar-menu';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { greetingForNow } from '@/lib/format';

interface AppHeaderProps {
  /** shows "Good morning / <name>" instead of a plain title */
  greeting?: boolean;
  title?: string;
  subtitle?: string;
}

export function AppHeader({ greeting = false, title, subtitle }: AppHeaderProps) {
  const { colors } = useTheme();
  const { currentUser } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
      <Pressable
        onPress={() => setMenuOpen(true)}
        hitSlop={8}
        style={({ pressed }) => [
          {
            borderWidth: 1.5,
            borderColor: colors.primaryBorder,
            borderRadius: 999,
            padding: 2,
          },
          pressed && { opacity: 0.7 },
        ]}>
        <Avatar name={currentUser?.name ?? '?'} size={40} />
      </Pressable>

      <View style={{ flex: 1, gap: 1 }}>
        {greeting ? (
          <>
            <AppText variant="caption" tone="secondary">
              {greetingForNow()}
            </AppText>
            <AppText variant="title" numberOfLines={1}>
              {currentUser?.name}
            </AppText>
          </>
        ) : (
          <>
            <AppText variant="title">{title}</AppText>
            {subtitle && (
              <AppText variant="caption" tone="secondary">
                {subtitle}
              </AppText>
            )}
          </>
        )}
      </View>

      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.surfaceBorder,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Ionicons name="notifications-outline" size={19} color={colors.textSecondary} />
        <View
          style={{
            position: 'absolute',
            top: 10,
            right: 11,
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: colors.primary,
          }}
        />
      </View>

      <AvatarMenu visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </View>
  );
}
