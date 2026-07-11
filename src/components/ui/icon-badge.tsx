import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

interface IconBadgeProps {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  background: string;
  size?: number;
}

export function IconBadge({ icon, color, background, size = 38 }: IconBadgeProps) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        backgroundColor: background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Ionicons name={icon} size={size * 0.5} color={color} />
    </View>
  );
}
