import { Ionicons } from '@expo/vector-icons';
import { Redirect, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { AppText } from '@/components/ui/app-text';
import { AppButton } from '@/components/ui/app-button';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/ui/glass-card';
import { Screen } from '@/components/ui/screen';
import { Segmented } from '@/components/ui/segmented';
import { StatTile } from '@/components/ui/stat-tile';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import type { Role } from '@/data/types';
import { formatDate, formatINR, formatPercent } from '@/lib/format';

export default function UserDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { isSuperAdmin, currentUser, userById, aggregatesFor, updateRole } = useApp();
  const [pendingRole, setPendingRole] = useState<Role | null>(null);

  const user = userById(id);
  const agg = useMemo(() => (user ? aggregatesFor(user.id) : null), [user, aggregatesFor]);
  const referrer = user?.referredBy ? userById(user.referredBy) : undefined;

  if (!isSuperAdmin) return <Redirect href="/" />;
  if (!user || !agg) return <Redirect href="/manage" />;

  const isSelf = user.id === currentUser?.id;
  const shownRole = pendingRole ?? user.role;

  const confirmRoleChange = () => {
    if (pendingRole && pendingRole !== user.role) updateRole(user.id, pendingRole);
    setPendingRole(null);
  };

  return (
    <Screen>
      <BackHeader title="User details" />

      <GlassCard strong>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.lg }}>
          <Avatar name={user.name} size={58} />
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="title">{user.name}</AppText>
            <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
              <Badge
                label={user.role === 'super_admin' ? 'Super Admin' : 'Member'}
                tone={user.role === 'super_admin' ? 'gold' : 'primary'}
              />
              <Badge
                label={user.status === 'active' ? 'Active' : 'Pending'}
                tone={user.status === 'active' ? 'success' : 'warning'}
              />
            </View>
          </View>
        </View>

        <View style={{ marginTop: Spacing.xl, gap: Spacing.md }}>
          <InfoRow icon="mail-outline" text={user.email} />
          <InfoRow icon="call-outline" text={user.phone || '—'} />
          <InfoRow icon="calendar-outline" text={`Joined ${formatDate(user.joinedAt)}`} />
          <InfoRow icon="ticket-outline" text={`Code ${user.referralCode}`} />
          <InfoRow
            icon="git-branch-outline"
            text={referrer ? `Referred by ${referrer.name}` : 'Root account'}
          />
        </View>
      </GlassCard>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <StatTile
          icon="pie-chart-outline"
          label="Portfolio"
          value={formatINR(agg.portfolio)}
          color={colors.primary}
          background={colors.primarySoft}
        />
        <StatTile
          icon="wallet-outline"
          label="Funds added"
          value={formatINR(user.deployed)}
          color={colors.teal}
          background={colors.tealSoft}
        />
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <StatTile
          icon="cash-outline"
          label="Earnings"
          value={formatINR(agg.totalEarnings)}
          color={colors.gold}
          background={colors.goldSoft}
        />
        <StatTile
          icon="people-outline"
          label="Referrals"
          value={`${agg.totalReferrals}`}
          caption={`${agg.activeReferrals} active`}
          color={colors.violet}
          background={colors.violetSoft}
        />
      </View>

      <GlassCard>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <AppText variant="heading">Daily return rate</AppText>
          <AppText variant="title" tone="success">
            {formatPercent(agg.dailyRate)}
          </AppText>
        </View>
        <AppText variant="caption" tone="muted" style={{ marginTop: 4 }}>
          Base {formatPercent(0.25)}
          {agg.bonusRate > 0 ? ` + ${formatPercent(agg.bonusRate)} referral bonus` : ' · no bonus yet'}
        </AppText>
      </GlassCard>

      <GlassCard>
        <AppText variant="heading">Role management</AppText>
        {isSelf ? (
          <AppText variant="caption" tone="muted" style={{ marginTop: Spacing.sm }}>
            You cannot change your own role.
          </AppText>
        ) : (
          <View style={{ marginTop: Spacing.lg, gap: Spacing.lg }}>
            <Segmented<Role>
              options={[
                { label: 'Member', value: 'member' },
                { label: 'Super Admin', value: 'super_admin' },
              ]}
              value={shownRole}
              onChange={(role) => setPendingRole(role === user.role ? null : role)}
            />
            {pendingRole && pendingRole !== user.role && (
              <View style={{ gap: Spacing.md }}>
                <AppText variant="caption" tone="secondary">
                  {pendingRole === 'super_admin'
                    ? `Grant ${user.name} full admin access, including user management?`
                    : `Remove ${user.name}'s admin access?`}
                </AppText>
                <View style={{ flexDirection: 'row', gap: Spacing.md }}>
                  <AppButton
                    label="Confirm change"
                    icon="checkmark"
                    small
                    onPress={confirmRoleChange}
                    style={{ flex: 1 }}
                  />
                  <AppButton
                    label="Cancel"
                    variant="glass"
                    small
                    onPress={() => setPendingRole(null)}
                    style={{ flex: 1 }}
                  />
                </View>
              </View>
            )}
          </View>
        )}
      </GlassCard>
    </Screen>
  );
}

function InfoRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
      <Ionicons name={icon} size={16} color={colors.textMuted} />
      <AppText variant="body" tone="secondary" style={{ flex: 1 }} numberOfLines={1}>
        {text}
      </AppText>
    </View>
  );
}
