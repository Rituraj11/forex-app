import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

type Tone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'gold';

interface BadgeProps {
  label: string;
  tone?: Tone;
}

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const { colors } = useTheme();
  const map: Record<Tone, { bg: string; fg: string }> = {
    primary: { bg: colors.primarySoft, fg: colors.primary },
    success: { bg: colors.successSoft, fg: colors.success },
    warning: { bg: colors.warningSoft, fg: colors.warning },
    danger: { bg: colors.dangerSoft, fg: colors.danger },
    gold: { bg: colors.goldSoft, fg: colors.gold },
    neutral: { bg: colors.surfaceStrong, fg: colors.textSecondary },
  };
  const { bg, fg } = map[tone];
  return (
    <View
      style={{
        backgroundColor: bg,
        borderRadius: Radius.pill,
        paddingHorizontal: 10,
        paddingVertical: 4,
        alignSelf: 'flex-start',
      }}>
      <AppText variant="caption" style={{ color: fg }}>
        {label}
      </AppText>
    </View>
  );
}
