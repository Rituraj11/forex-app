import { AppText } from '@/components/ui/app-text';
import { IconBadge } from '@/components/ui/icon-badge';
import { ListRow } from '@/components/ui/list-row';
import { useTheme } from '@/context/theme-context';
import type { EarningEntry } from '@/data/types';
import { formatDate, formatINR } from '@/lib/format';

export function EarningRow({ entry }: { entry: EarningEntry }) {
  const { colors } = useTheme();
  const isBonus = entry.type === 'referral_bonus';
  return (
    <ListRow
      bare
      left={
        <IconBadge
          icon={isBonus ? 'gift-outline' : 'trending-up'}
          color={isBonus ? colors.gold : colors.success}
          background={isBonus ? colors.goldSoft : colors.successSoft}
          size={36}
        />
      }
      title={isBonus ? 'Referral bonus' : 'Daily return'}
      subtitle={formatDate(entry.date)}
      right={
        <AppText variant="label" tone="success">
          {formatINR(entry.amount, { signed: true })}
        </AppText>
      }
    />
  );
}
