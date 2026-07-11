import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { AppText } from '@/components/ui/app-text';
import { AppButton } from '@/components/ui/app-button';
import { GlassCard } from '@/components/ui/glass-card';
import { Screen } from '@/components/ui/screen';
import { FontFamily, Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { formatINR, formatPercent } from '@/lib/format';

const PRESETS = [10000, 25000, 50000, 100000];
const MIN_AMOUNT = 1000;

export default function AddFundsScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { currentUser, aggregatesFor, addFunds } = useApp();
  const [raw, setRaw] = useState('');
  const [done, setDone] = useState<number | null>(null);

  const agg = useMemo(
    () => (currentUser ? aggregatesFor(currentUser.id) : null),
    [currentUser, aggregatesFor],
  );

  if (!currentUser || !agg) return null;

  const amount = parseInt(raw.replace(/[^0-9]/g, ''), 10) || 0;
  const projectedDaily = Math.round((amount * agg.dailyRate) / 100);

  const confirm = () => {
    addFunds(amount);
    setDone(amount);
  };

  if (done !== null) {
    return (
      <Screen scroll={false} contentStyle={{ justifyContent: 'center', alignItems: 'center', gap: Spacing.lg }}>
        <View
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            backgroundColor: colors.successSoft,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Ionicons name="checkmark" size={44} color={colors.success} />
        </View>
        <AppText variant="title">Funds deployed</AppText>
        <AppText variant="display" tone="hero">
          {formatINR(done)}
        </AppText>
        <AppText variant="caption" tone="muted" style={{ textAlign: 'center', maxWidth: 280 }}>
          Your funds start earning at {formatPercent(agg.dailyRate)} per day immediately.
        </AppText>
        <AppButton
          label="Done"
          icon="checkmark-done-outline"
          onPress={() => router.back()}
          style={{ alignSelf: 'stretch', marginTop: Spacing.lg }}
        />
      </Screen>
    );
  }

  return (
    <Screen keyboard>
      <BackHeader title="Add funds" />

      <GlassCard strong contentStyle={{ padding: Spacing.xl, gap: Spacing.lg }}>
        <AppText variant="caption" tone="secondary">
          Amount to deploy
        </AppText>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
          <AppText variant="display" tone="hero" style={{ fontSize: 30 }}>
            ₹
          </AppText>
          <TextInput
            value={raw}
            onChangeText={(t) => setRaw(t.replace(/[^0-9]/g, ''))}
            placeholder="0"
            placeholderTextColor={colors.textMuted}
            keyboardType="number-pad"
            style={{
              flex: 1,
              fontFamily: FontFamily.displayBold,
              fontSize: 34,
              color: colors.heroNumber,
              paddingVertical: 0,
            }}
          />
        </View>
        <View style={{ flexDirection: 'row', gap: Spacing.sm, flexWrap: 'wrap' }}>
          {PRESETS.map((preset) => (
            <Pressable
              key={preset}
              onPress={() => setRaw(String(amount + preset))}
              style={({ pressed }) => [
                {
                  paddingHorizontal: Spacing.md,
                  paddingVertical: Spacing.sm,
                  borderRadius: Radius.pill,
                  backgroundColor: colors.primarySoft,
                  borderWidth: 1,
                  borderColor: colors.primaryBorder,
                },
                pressed && { opacity: 0.7 },
              ]}>
              <AppText variant="label" tone="primary">
                +{formatINR(preset)}
              </AppText>
            </Pressable>
          ))}
        </View>
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.lg, gap: Spacing.md }}>
        <InfoLine
          icon="flash-outline"
          text={`Earns at your current rate of ${formatPercent(agg.dailyRate)} / day`}
        />
        <InfoLine
          icon="trending-up"
          text={
            amount >= MIN_AMOUNT
              ? `Projected ${formatINR(projectedDaily)} per day on this deposit`
              : `Minimum deposit is ${formatINR(MIN_AMOUNT)}`
          }
        />
        <InfoLine icon="shield-checkmark-outline" text="Demo build — no real money is moved" />
      </GlassCard>

      <AppButton
        label={amount >= MIN_AMOUNT ? `Deploy ${formatINR(amount)}` : 'Enter an amount'}
        icon="rocket-outline"
        disabled={amount < MIN_AMOUNT}
        onPress={confirm}
      />
    </Screen>
  );
}

function InfoLine({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
      <Ionicons name={icon} size={16} color={colors.primary} />
      <AppText variant="caption" tone="secondary" style={{ flex: 1 }}>
        {text}
      </AppText>
    </View>
  );
}
