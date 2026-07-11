import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ListRow } from '@/components/ui/list-row';
import type { User } from '@/data/types';
import { formatDate } from '@/lib/format';

export function ReferralRow({ user }: { user: User }) {
  return (
    <ListRow
      bare
      left={<Avatar name={user.name} size={38} />}
      title={user.name}
      subtitle={`Joined ${formatDate(user.joinedAt)}`}
      right={
        user.status === 'active' ? (
          <Badge label="Active" tone="success" />
        ) : (
          <Badge label="Pending" tone="warning" />
        )
      }
    />
  );
}
