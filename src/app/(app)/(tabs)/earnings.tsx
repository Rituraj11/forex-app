import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { EarningRow } from '@/components/domain/earning-row';
import { AppText } from '@/components/ui/app-text';
import { BarChart, type BarDatum } from '@/components/ui/bar-chart';
import { EmptyState } from '@/components/ui/empty-state';
import { GlassCard } from '@/components/ui/glass-card';
import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { Segmented } from '@/components/ui/segmented';
import { StatTile } from '@/components/ui/stat-tile';
import { ViewMore } from '@/components/ui/view-more';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { usePagination } from '@/hooks/use-pagination';
import type { EarningEntry } from '@/data/types';
import {
  daysAgoISO,
  formatDateShort,
  formatINR,
  formatINRCompact,
  monthLabel,
} from '@/lib/format';

type Period = '14d' | '30d';

export default function EarningsScreen() {
  const { colors } = useTheme();
  const { currentUser, aggregatesFor, earningsFor } = useApp();
  const [period, setPeriod] = useState<Period>('14d');

  const entries = useMemo(
    () => (currentUser ? earningsFor(currentUser.id) : []),
    [currentUser, earningsFor],
  );
  const agg = useMemo(
    () => (currentUser ? aggregatesFor(currentUser.id) : null),
    [currentUser, aggregatesFor],
  );

  const chartData = useMemo<BarDatum[]>(() => {
    const days = period === '14d' ? 14 : 30;
    const byDate = new Map<string, number>();
    for (const e of entries) {
      byDate.set(e.date, (byDate.get(e.date) ?? 0) + e.amount);
    }
    const data: BarDatum[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const iso = daysAgoISO(i);
      const d = new Date(iso);
      data.push({
        id: iso,
        label: period === '14d' ? `${d.getDate()}` : i % 5 === 0 ? `${d.getDate()}` : '',
        value: byDate.get(iso) ?? 0,
        detail: formatDateShort(iso),
      });
    }
    return data;
  }, [entries, period]);

  const {
    visible: visibleEntries,
    hasMore,
    remaining,
    showMore,
  } = usePagination(entries, 5);

  const historyGroups = useMemo(() => {
    const groups: { month: string; items: EarningEntry[] }[] = [];
    for (const entry of visibleEntries) {
      const month = monthLabel(entry.date);
      const last = groups[groups.length - 1];
      if (last && last.month === month) last.items.push(entry);
      else groups.push({ month, items: [entry] });
    }
    return groups;
  }, [visibleEntries]);

  if (!currentUser || !agg) return null;

  return (
    <Screen tabScreen>
      <AppHeader title="Earnings" subtitle="Everything your money made" />

      <GlassCard strong>
        <AppText variant="caption" tone="secondary">
          Total earned
        </AppText>
        <AppText variant="display" tone="hero" style={{ marginTop: Spacing.sm }}>
          {formatINR(agg.totalEarnings)}
        </AppText>
        <View style={{ flexDirection: 'row', gap: Spacing.lg, marginTop: 6 }}>
          <AppText variant="label" tone="success">
            {formatINR(agg.todayEarnings, { signed: true })} today
          </AppText>
          <AppText variant="label" tone="muted">
            · {formatINR(agg.monthEarnings, { signed: true })} this month
          </AppText>
        </View>
      </GlassCard>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <StatTile
          icon="speedometer-outline"
          label="Daily average"
          value={formatINR(agg.avgDaily)}
          color={colors.primary}
          background={colors.primarySoft}
        />
        <StatTile
          icon="gift-outline"
          label="Referral bonus"
          value={formatINR(agg.referralEarnings)}
          caption="lifetime"
          color={colors.gold}
          background={colors.goldSoft}
        />
      </View>

      <GlassCard>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: Spacing.lg,
          }}>
          <AppText variant="heading">Earnings trend</AppText>
          <View style={{ width: 150 }}>
            <Segmented<Period>
              options={[
                { label: '14D', value: '14d' },
                { label: '30D', value: '30d' },
              ]}
              value={period}
              onChange={setPeriod}
            />
          </View>
        </View>
        <BarChart data={chartData} formatValue={(v) => formatINRCompact(v)} />
      </GlassCard>

      <SectionHeader title="History" />
      {historyGroups.length === 0 ? (
        <GlassCard>
          <EmptyState
            icon="hourglass-outline"
            title="No earnings yet"
            message="Deploy funds to start earning daily returns."
          />
        </GlassCard>
      ) : (
        historyGroups.map((group, gi) => (
          <View key={group.month} style={{ gap: Spacing.sm }}>
            <AppText variant="caption" tone="muted" style={{ marginLeft: 4 }}>
              {group.month}
            </AppText>
            <GlassCard contentStyle={{ paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xs }}>
              {group.items.map((entry, i) => (
                <View key={entry.id}>
                  {i > 0 && <View style={{ height: 1, backgroundColor: colors.divider }} />}
                  <EarningRow entry={entry} />
                </View>
              ))}
              {hasMore && gi === historyGroups.length - 1 && (
                <ViewMore onPress={showMore} remaining={remaining} divider />
              )}
            </GlassCard>
          </View>
        ))
      )}
    </Screen>
  );
}
