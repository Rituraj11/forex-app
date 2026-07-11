import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { EarningRow } from '@/components/domain/earning-row';
import { AppText } from '@/components/ui/app-text';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/ui/glass-card';
import { IconBadge } from '@/components/ui/icon-badge';
import { ListRow } from '@/components/ui/list-row';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { ViewMore } from '@/components/ui/view-more';
import { Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { BASE_DAILY_RATE } from '@/data/mock';
import { usePagination } from '@/hooks/use-pagination';
import type { EarningEntry, Transaction } from '@/data/types';
import { formatDate, formatINR, formatPercent } from '@/lib/format';

type ActivityItem =
  | { kind: 'earning'; date: string; entry: EarningEntry }
  | { kind: 'transaction'; date: string; tx: Transaction };

export default function HomeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { currentUser, aggregatesFor, earningsFor, transactionsFor } = useApp();

  const agg = useMemo(
    () => (currentUser ? aggregatesFor(currentUser.id) : null),
    [currentUser, aggregatesFor],
  );

  const activity = useMemo<ActivityItem[]>(() => {
    if (!currentUser) return [];
    const earnings = earningsFor(currentUser.id).map(
      (entry): ActivityItem => ({ kind: 'earning', date: entry.date, entry }),
    );
    const txs = transactionsFor(currentUser.id).map(
      (tx): ActivityItem => ({ kind: 'transaction', date: tx.date, tx }),
    );
    return [...earnings, ...txs].sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [currentUser, earningsFor, transactionsFor]);

  const { visible: visibleActivity, hasMore, remaining, showMore } = usePagination(activity, 5);

  if (!currentUser || !agg) return null;

  return (
    <Screen tabScreen>
      <AppHeader greeting />

      <GlassCard strong>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <AppText variant="caption" tone="secondary">
            Total portfolio value
          </AppText>
          <Badge label="Invite-only" tone="primary" />
        </View>
        <AppText variant="display" tone="hero" style={{ marginTop: Spacing.sm }}>
          {formatINR(agg.portfolio)}
        </AppText>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 }}>
          <Ionicons name="trending-up" size={15} color={colors.success} />
          <AppText variant="label" tone="success">
            {formatINR(agg.todayEarnings, { signed: true })} today
          </AppText>
          <AppText variant="label" tone="muted">
            · {formatPercent(agg.dailyRate)} / day
          </AppText>
        </View>

        <View
          style={{
            flexDirection: 'row',
            marginTop: Spacing.xl,
            paddingTop: Spacing.lg,
            borderTopWidth: 1,
            borderTopColor: colors.divider,
            gap: Spacing.lg,
          }}>
          <HeroStat
            icon="wallet-outline"
            color={colors.teal}
            background={colors.tealSoft}
            label="Funds added"
            value={formatINR(currentUser.deployed)}
          />
          <View style={{ width: 1, backgroundColor: colors.divider }} />
          <HeroStat
            icon="cash-outline"
            color={colors.gold}
            background={colors.goldSoft}
            label="Total earnings"
            value={formatINR(agg.totalEarnings)}
          />
        </View>
      </GlassCard>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <QuickAction
          label="Add fund"
          icon="add"
          primary
          onPress={() => router.push('/add-funds')}
        />
        <QuickAction
          label="Refer"
          icon="person-add-outline"
          onPress={() => router.push('/referrals')}
        />
      </View>

      <GlassCard>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <AppText variant="caption" tone="secondary">
            Your daily return rate
          </AppText>
          <Badge label={`Base ${formatPercent(BASE_DAILY_RATE)}`} tone="neutral" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: Spacing.sm }}>
          <AppText variant="display" tone="success" style={{ fontSize: 28, lineHeight: 36 }}>
            {formatPercent(agg.dailyRate)}
          </AppText>
          <AppText variant="heading" tone="secondary">
            / day
          </AppText>
        </View>
        <AppText variant="caption" tone="muted" style={{ marginTop: 2 }}>
          {agg.bonusRate > 0
            ? `+${formatPercent(agg.bonusRate)} referral bonus applied`
            : 'Refer members to unlock rate bonuses'}
        </AppText>
        <Pressable
          onPress={() => router.push('/referrals')}
          style={({ pressed }) => [
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              marginTop: Spacing.lg,
            },
            pressed && { opacity: 0.6 },
          ]}>
          <AppText variant="label" tone="primary">
            View referral tiers
          </AppText>
          <Ionicons name="arrow-forward" size={14} color={colors.primary} />
        </Pressable>
      </GlassCard>

      <SectionHeader title="Recent activity" />
      <GlassCard contentStyle={{ paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xs }}>
        {visibleActivity.map((item, i) => (
          <View key={item.kind === 'earning' ? item.entry.id : item.tx.id}>
            {i > 0 && <View style={{ height: 1, backgroundColor: colors.divider }} />}
            {item.kind === 'earning' ? <EarningRow entry={item.entry} /> : <TransactionRow tx={item.tx} />}
          </View>
        ))}
        {hasMore && <ViewMore onPress={showMore} remaining={remaining} divider />}
      </GlassCard>
    </Screen>
  );
}

function HeroStat({
  icon,
  color,
  background,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  background: string;
  label: string;
  value: string;
}) {
  return (
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
      <IconBadge icon={icon} color={color} background={background} size={34} />
      <View style={{ gap: 1, flex: 1 }}>
        <AppText variant="caption" tone="muted">
          {label}
        </AppText>
        <AppText variant="heading" numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </AppText>
      </View>
    </View>
  );
}

function QuickAction({
  label,
  icon,
  onPress,
  primary = false,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  primary?: boolean;
}) {
  const { colors } = useTheme();
  const inner = (
    <View style={{ alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.lg }}>
      <Ionicons name={icon} size={22} color={primary ? colors.onPrimary : colors.text} />
      <AppText variant="label" tone={primary ? 'inverse' : 'default'}>
        {label}
      </AppText>
    </View>
  );
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        { flex: 1, borderRadius: Radius.lg, overflow: 'hidden' },
        !primary && {
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.surfaceBorder,
        },
        pressed && { opacity: 0.85 },
      ]}>
      {primary ? (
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

function TransactionRow({ tx }: { tx: Transaction }) {
  const { colors } = useTheme();
  const isDeposit = tx.type === 'deposit';
  return (
    <ListRow
      bare
      left={
        <IconBadge
          icon={isDeposit ? 'arrow-down-circle-outline' : 'arrow-up-circle-outline'}
          color={isDeposit ? colors.teal : colors.violet}
          background={isDeposit ? colors.tealSoft : colors.violetSoft}
          size={36}
        />
      }
      title={tx.note}
      subtitle={`${formatDate(tx.date)}${tx.status === 'pending' ? ' · Pending' : ''}`}
      right={
        <AppText variant="label" tone={isDeposit ? 'default' : 'secondary'}>
          {isDeposit ? formatINR(tx.amount) : formatINR(-tx.amount)}
        </AppText>
      }
    />
  );
}
