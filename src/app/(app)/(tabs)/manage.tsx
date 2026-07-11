import { Redirect, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { UserRow } from '@/components/domain/user-row';
import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';
import { Segmented } from '@/components/ui/segmented';
import { StatTile } from '@/components/ui/stat-tile';
import { TextField } from '@/components/ui/text-field';
import { ViewMore } from '@/components/ui/view-more';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { usePagination } from '@/hooks/use-pagination';
import { formatINRCompact } from '@/lib/format';

type Filter = 'all' | 'members' | 'admins';

export default function ManageScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { users, currentUser, isSuperAdmin } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const totals = useMemo(() => {
    const deployed = users.reduce((sum, u) => sum + u.deployed, 0);
    const admins = users.filter((u) => u.role === 'super_admin').length;
    return { deployed, admins };
  }, [users]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users
      .filter((u) => {
        if (filter === 'members' && u.role !== 'member') return false;
        if (filter === 'admins' && u.role !== 'super_admin') return false;
        if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [users, query, filter]);

  const {
    visible: visibleUsers,
    hasMore,
    remaining,
    showMore,
  } = usePagination(filtered, 5, `${query}|${filter}`);

  if (!isSuperAdmin) return <Redirect href="/" />;

  return (
    <Screen tabScreen>
      <AppHeader title="Manage" subtitle={`${users.length} registered users`} />

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <StatTile
          icon="people-outline"
          label="Total users"
          value={`${users.length}`}
          caption={`${totals.admins} admin${totals.admins === 1 ? '' : 's'}`}
          color={colors.primary}
          background={colors.primarySoft}
        />
        <StatTile
          icon="briefcase-outline"
          label="Funds deployed"
          value={formatINRCompact(totals.deployed)}
          caption="across all users"
          color={colors.teal}
          background={colors.tealSoft}
        />
      </View>

      <TextField
        icon="search-outline"
        placeholder="Search by name or email"
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
      />

      <Segmented<Filter>
        options={[
          { label: 'All', value: 'all' },
          { label: 'Members', value: 'members' },
          { label: 'Admins', value: 'admins' },
        ]}
        value={filter}
        onChange={setFilter}
      />

      <View style={{ gap: Spacing.md }}>
        {filtered.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No users found"
            message="Try a different search or filter."
          />
        ) : (
          <>
            {visibleUsers.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                isSelf={user.id === currentUser?.id}
                onPress={() => router.push({ pathname: '/users/[id]', params: { id: user.id } })}
              />
            ))}
            {hasMore && <ViewMore onPress={showMore} remaining={remaining} />}
          </>
        )}
      </View>
    </Screen>
  );
}
