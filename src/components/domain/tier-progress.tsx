import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';
import { REFERRAL_TIERS } from '@/data/mock';
import { formatPercent } from '@/lib/format';

export function TierProgress({ activeReferrals }: { activeReferrals: number }) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: Spacing.lg }}>
      {REFERRAL_TIERS.map((tier) => {
        const unlocked = activeReferrals >= tier.count;
        const progress = Math.min(1, activeReferrals / tier.count);
        return (
          <View key={tier.count} style={{ gap: Spacing.sm }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
              <Ionicons
                name={unlocked ? 'checkmark-circle' : 'lock-closed-outline'}
                size={18}
                color={unlocked ? colors.success : colors.textMuted}
              />
              <AppText variant="label" style={{ flex: 1 }} tone={unlocked ? 'default' : 'secondary'}>
                {tier.count} referrals
              </AppText>
              <AppText variant="label" tone={unlocked ? 'success' : 'muted'}>
                +{formatPercent(tier.bonus)} daily
              </AppText>
            </View>
            <ProgressBar value={progress} color={unlocked ? colors.success : colors.primary} />
          </View>
        );
      })}
      <AppText variant="caption" tone="muted">
        {activeReferrals} active referral{activeReferrals === 1 ? '' : 's'} — bonuses apply to your
        daily return rate automatically.
      </AppText>
    </View>
  );
}
