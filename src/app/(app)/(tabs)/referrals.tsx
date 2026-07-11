import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useMemo, useState } from 'react';
import { Pressable, Share, View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { ReferralRow } from '@/components/domain/referral-row';
import { TierProgress } from '@/components/domain/tier-progress';
import { AppText } from '@/components/ui/app-text';
import { AppButton } from '@/components/ui/app-button';
import { EmptyState } from '@/components/ui/empty-state';
import { GlassCard } from '@/components/ui/glass-card';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { StatTile } from '@/components/ui/stat-tile';
import { ViewMore } from '@/components/ui/view-more';
import { APP_NAME } from '@/constants/app';
import { FontFamily, Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { usePagination } from '@/hooks/use-pagination';
import { formatINR, formatPercent } from '@/lib/format';

export default function ReferralsScreen() {
  const { colors } = useTheme();
  const { currentUser, aggregatesFor, referralsOf } = useApp();
  const [copied, setCopied] = useState(false);

  const agg = useMemo(
    () => (currentUser ? aggregatesFor(currentUser.id) : null),
    [currentUser, aggregatesFor],
  );
  const referrals = useMemo(
    () =>
      currentUser
        ? [...referralsOf(currentUser.id)].sort((a, b) => (a.joinedAt < b.joinedAt ? 1 : -1))
        : [],
    [currentUser, referralsOf],
  );

  const {
    visible: visibleReferrals,
    hasMore,
    remaining,
    showMore,
  } = usePagination(referrals, 5);

  if (!currentUser || !agg) return null;

  const copyCode = async () => {
    await Clipboard.setStringAsync(currentUser.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareInvite = () => {
    Share.share({
      message: `Join me on ${APP_NAME} — an invite-only earnings circle. Sign up with my referral code ${currentUser.referralCode} to get started.`,
    }).catch(() => {});
  };

  return (
    <Screen tabScreen>
      <AppHeader title="Referrals" subtitle="Grow the circle, boost your rate" />

      <GlassCard strong>
        <AppText variant="caption" tone="secondary">
          Your referral code
        </AppText>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: Spacing.md,
            marginTop: Spacing.sm,
          }}>
          <AppText
            variant="display"
            tone="hero"
            style={{ fontSize: 28, lineHeight: 36, letterSpacing: 2, flex: 1 }}>
            {currentUser.referralCode}
          </AppText>
          <Pressable
            onPress={copyCode}
            style={({ pressed }) => [
              {
                width: 44,
                height: 44,
                borderRadius: Radius.md,
                backgroundColor: copied ? colors.successSoft : colors.surfaceStrong,
                borderWidth: 1,
                borderColor: copied ? colors.success : colors.surfaceBorder,
                alignItems: 'center',
                justifyContent: 'center',
              },
              pressed && { opacity: 0.7 },
            ]}>
            <Ionicons
              name={copied ? 'checkmark' : 'copy-outline'}
              size={18}
              color={copied ? colors.success : colors.text}
            />
          </Pressable>
        </View>
        <AppButton
          label="Invite a friend"
          icon="share-social-outline"
          onPress={shareInvite}
          style={{ marginTop: Spacing.lg }}
        />
      </GlassCard>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <StatTile
          icon="people-outline"
          label="Referrals"
          value={`${agg.totalReferrals}`}
          caption={`${agg.activeReferrals} active`}
          color={colors.primary}
          background={colors.primarySoft}
        />
        <StatTile
          icon="flash-outline"
          label="Rate bonus"
          value={agg.bonusRate > 0 ? `+${formatPercent(agg.bonusRate)}` : '—'}
          caption="per day"
          color={colors.teal}
          background={colors.tealSoft}
        />
        <StatTile
          icon="gift-outline"
          label="Earned"
          value={formatINR(agg.referralEarnings)}
          color={colors.gold}
          background={colors.goldSoft}
        />
      </View>

      <GlassCard>
        <AppText variant="heading" style={{ marginBottom: Spacing.lg }}>
          Referral tiers
        </AppText>
        <TierProgress activeReferrals={agg.activeReferrals} />
      </GlassCard>

      <SectionHeader title={`Your referrals (${referrals.length})`} />
      <GlassCard contentStyle={{ paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xs }}>
        {referrals.length === 0 ? (
          <EmptyState
            icon="person-add-outline"
            title="No referrals yet"
            message="Share your code — every active member you bring raises your daily rate."
          />
        ) : (
          <>
            {visibleReferrals.map((user, i) => (
              <View key={user.id}>
                {i > 0 && <View style={{ height: 1, backgroundColor: colors.divider }} />}
                <ReferralRow user={user} />
              </View>
            ))}
            {hasMore && <ViewMore onPress={showMore} remaining={remaining} divider />}
          </>
        )}
      </GlassCard>

      <AppText
        variant="caption"
        tone="muted"
        style={{ textAlign: 'center', fontFamily: FontFamily.regular }}>
        Bonuses apply while referred members stay active.
      </AppText>
    </Screen>
  );
}
