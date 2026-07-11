import { Ionicons } from '@expo/vector-icons';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { GlassCard } from '@/components/ui/glass-card';
import { IconBadge } from '@/components/ui/icon-badge';
import { Radius, Spacing } from '@/constants/theme';

interface StatTileProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  caption?: string;
  color: string;
  background: string;
  style?: StyleProp<ViewStyle>;
}

export function StatTile({ icon, label, value, caption, color, background, style }: StatTileProps) {
  return (
    <GlassCard radius={Radius.lg} style={[{ flex: 1 }, style]} contentStyle={{ padding: Spacing.lg, gap: Spacing.md }}>
      <IconBadge icon={icon} color={color} background={background} size={34} />
      <View style={{ gap: 2 }}>
        <AppText variant="caption" tone="secondary">
          {label}
        </AppText>
        <AppText variant="heading" numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </AppText>
        {caption && (
          <AppText variant="caption" tone="muted">
            {caption}
          </AppText>
        )}
      </View>
    </GlassCard>
  );
}
