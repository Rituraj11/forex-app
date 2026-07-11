import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Switch, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/ui/glass-card';
import { Screen } from '@/components/ui/screen';
import { Segmented } from '@/components/ui/segmented';
import { SUPPORT_EMAIL } from '@/constants/app';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemePreference } from '@/context/theme-context';

export default function PreferencesScreen() {
  const { colors, preference, setPreference } = useTheme();
  const [earningsAlerts, setEarningsAlerts] = useState(true);
  const [referralAlerts, setReferralAlerts] = useState(true);
  const [productNews, setProductNews] = useState(false);
  const [biometric, setBiometric] = useState(false);

  return (
    <Screen>
      <BackHeader title="Preferences" />

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.lg }}>
        <AppText variant="heading">Appearance</AppText>
        <Segmented<ThemePreference>
          options={[
            { label: 'System', value: 'system' },
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ]}
          value={preference}
          onChange={setPreference}
        />
        <AppText variant="caption" tone="muted">
          System follows your device setting automatically.
        </AppText>
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.xs }}>
        <AppText variant="heading" style={{ marginBottom: Spacing.sm }}>
          Notifications
        </AppText>
        <ToggleRow
          icon="trending-up"
          label="Earnings updates"
          caption="Daily return credited to your account"
          value={earningsAlerts}
          onChange={setEarningsAlerts}
        />
        <ToggleRow
          icon="people-outline"
          label="Referral activity"
          caption="New sign-ups and tier unlocks"
          value={referralAlerts}
          onChange={setReferralAlerts}
        />
        <ToggleRow
          icon="megaphone-outline"
          label="Product news"
          caption="Feature announcements"
          value={productNews}
          onChange={setProductNews}
        />
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.xs }}>
        <AppText variant="heading" style={{ marginBottom: Spacing.sm }}>
          Security
        </AppText>
        <ToggleRow
          icon="finger-print-outline"
          label="Biometric unlock"
          caption="Use Face ID / fingerprint to open the app"
          value={biometric}
          onChange={setBiometric}
        />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: 10 }}>
          <Ionicons name="key-outline" size={18} color={colors.textSecondary} />
          <AppText variant="body" style={{ flex: 1 }}>
            Change password
          </AppText>
          <Badge label="Coming soon" tone="neutral" />
        </View>
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.md }}>
        <AppText variant="heading" style={{ marginBottom: Spacing.xs }}>
          About
        </AppText>
        <AboutRow icon="cube-outline" label="Version" value="1.0.0" />
        <AboutRow icon="document-text-outline" label="Terms of service" value="" />
        <AboutRow icon="mail-open-outline" label="Support" value={SUPPORT_EMAIL} />
      </GlassCard>
    </Screen>
  );
}

function ToggleRow({
  icon,
  label,
  caption,
  value,
  onChange,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  caption: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: 10 }}>
      <Ionicons name={icon} size={18} color={colors.textSecondary} />
      <View style={{ flex: 1, gap: 1 }}>
        <AppText variant="body">{label}</AppText>
        <AppText variant="caption" tone="muted">
          {caption}
        </AppText>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.primary, false: colors.chartTrack }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

function AboutRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
      <Ionicons name={icon} size={18} color={colors.textSecondary} />
      <AppText variant="body" style={{ flex: 1 }}>
        {label}
      </AppText>
      <AppText variant="caption" tone="muted">
        {value}
      </AppText>
    </View>
  );
}
