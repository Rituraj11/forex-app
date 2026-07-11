import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Modal, Pressable, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';

interface AvatarMenuProps {
  visible: boolean;
  onClose: () => void;
}

export function AvatarMenu({ visible, onClose }: AvatarMenuProps) {
  const { colors, scheme, setPreference } = useTheme();
  const { currentUser, isSuperAdmin, signOut } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  if (!currentUser) return null;

  const go = (path: '/profile' | '/preferences') => {
    onClose();
    router.push(path);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]} onPress={onClose} />
      <View
        style={{
          position: 'absolute',
          top: insets.top + 60,
          left: Spacing.xl,
          width: 280,
          borderRadius: Radius.xl,
          borderWidth: 1,
          borderColor: colors.surfaceBorder,
          backgroundColor: colors.tabBarSolid,
          padding: Spacing.sm,
          shadowColor: '#000',
          shadowOpacity: 0.25,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 12 },
          elevation: 12,
        }}>
        <View style={[styles.userRow, { borderBottomColor: colors.divider }]}>
          <Avatar name={currentUser.name} size={42} />
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="heading" numberOfLines={1} style={{ fontSize: 15 }}>
              {currentUser.name}
            </AppText>
            <AppText variant="caption" tone="muted" numberOfLines={1}>
              {currentUser.email}
            </AppText>
          </View>
          {isSuperAdmin && <Badge label="Admin" tone="gold" />}
        </View>

        <MenuItem icon="person-outline" label="Profile" onPress={() => go('/profile')} />
        <MenuItem icon="options-outline" label="Preferences" onPress={() => go('/preferences')} />

        <View style={styles.item}>
          <Ionicons name="moon-outline" size={18} color={colors.textSecondary} />
          <AppText variant="body" style={{ flex: 1 }}>
            Dark mode
          </AppText>
          <Switch
            value={scheme === 'dark'}
            onValueChange={(on) => setPreference(on ? 'dark' : 'light')}
            trackColor={{ true: colors.primary, false: colors.chartTrack }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={{ height: 1, backgroundColor: colors.divider, marginVertical: 4 }} />

        <MenuItem
          icon="log-out-outline"
          label="Log out"
          destructive
          onPress={() => {
            onClose();
            signOut();
          }}
        />
      </View>
    </Modal>
  );
}

function MenuItem({
  icon,
  label,
  onPress,
  destructive = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  destructive?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && { backgroundColor: colors.surfacePressed, borderRadius: Radius.md }]}>
      <Ionicons name={icon} size={18} color={destructive ? colors.danger : colors.textSecondary} />
      <AppText variant="body" tone={destructive ? 'danger' : 'default'} style={{ flex: 1 }}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    marginBottom: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
  },
});
