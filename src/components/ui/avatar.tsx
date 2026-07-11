import { LinearGradient } from 'expo-linear-gradient';

import { AppText } from '@/components/ui/app-text';
import { initials } from '@/lib/format';

const GRADIENTS: [string, string][] = [
  ['#6D74F6', '#8B5CF6'],
  ['#0EA5E9', '#6366F1'],
  ['#10B981', '#0D9488'],
  ['#F59E0B', '#EF4444'],
  ['#EC4899', '#8B5CF6'],
  ['#14B8A6', '#3B82F6'],
];

function gradientFor(name: string): [string, string] {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return GRADIENTS[h % GRADIENTS.length];
}

interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 40 }: AvatarProps) {
  const pair = gradientFor(name);
  return (
    <LinearGradient
      colors={pair}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <AppText
        variant="label"
        tone="inverse"
        style={{ fontSize: size * 0.34, lineHeight: size * 0.44 }}>
        {initials(name)}
      </AppText>
    </LinearGradient>
  );
}
