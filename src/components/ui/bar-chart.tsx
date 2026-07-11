import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

export interface BarDatum {
  id: string;
  label: string;
  value: number;
  detail: string;
}

interface BarChartProps {
  data: BarDatum[];
  height?: number;
  formatValue: (value: number) => string;
  /** show a label under every nth bar (1 = all) */
  labelEvery?: number;
}

export function BarChart({ data, height = 140, formatValue, labelEvery = 1 }: BarChartProps) {
  const { colors } = useTheme();
  const [selectedId, setSelectedId] = useState<string | null>(data[data.length - 1]?.id ?? null);

  useEffect(() => {
    setSelectedId(data[data.length - 1]?.id ?? null);
  }, [data]);

  const max = Math.max(1, ...data.map((d) => d.value));
  const selected = data.find((d) => d.id === selectedId) ?? data[data.length - 1];

  return (
    <View style={{ gap: Spacing.lg }}>
      {selected && (
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: Spacing.sm }}>
          <AppText variant="title" tone="hero">
            {formatValue(selected.value)}
          </AppText>
          <AppText variant="caption" tone="muted">
            {selected.detail}
          </AppText>
        </View>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 5, height }}>
        {data.map((d, i) => {
          const active = d.id === selected?.id;
          const barHeight = Math.max(6, (d.value / max) * (height - 24));
          return (
            <Pressable
              key={d.id}
              onPress={() => setSelectedId(d.id)}
              style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 6, height }}>
              <View
                style={{
                  width: '100%',
                  maxWidth: 26,
                  height: barHeight,
                  borderRadius: 6,
                  backgroundColor: active ? colors.primary : colors.primarySoft,
                  borderWidth: active ? 0 : 1,
                  borderColor: colors.primaryBorder,
                }}
              />
              <AppText variant="caption" tone={active ? 'primary' : 'muted'} style={{ fontSize: 10 }}>
                {i % labelEvery === 0 ? d.label : ''}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
