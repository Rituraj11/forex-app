import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ListRow } from '@/components/ui/list-row';
import type { User } from '@/data/types';

interface UserRowProps {
  user: User;
  isSelf?: boolean;
  onPress: () => void;
}

export function UserRow({ user, isSelf = false, onPress }: UserRowProps) {
  return (
    <ListRow
      left={<Avatar name={user.name} size={40} />}
      title={isSelf ? `${user.name} (you)` : user.name}
      subtitle={user.email}
      right={
        user.role === 'super_admin' ? (
          <Badge label="Super Admin" tone="gold" />
        ) : user.status === 'pending' ? (
          <Badge label="Pending" tone="warning" />
        ) : (
          <Badge label="Member" tone="primary" />
        )
      }
      chevron
      onPress={onPress}
    />
  );
}
