import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { AppButton } from '@/components/ui/app-button';
import { Avatar } from '@/components/ui/avatar';
import { GlassCard } from '@/components/ui/glass-card';
import { ListRow } from '@/components/ui/list-row';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { APP_NAME, APP_TAGLINE } from '@/constants/app';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { DEMO_ADMIN_EMAIL, DEMO_MEMBER_EMAIL, DEMO_PASSWORD } from '@/data/mock';

export default function SignInScreen() {
  const { colors } = useTheme();
  const { signIn } = useApp();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    setError(null);
    const result = signIn(email, password);
    if (!result.ok) setError(result.error);
  };

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword(DEMO_PASSWORD);
    setError(null);
  };

  return (
    <Screen keyboard contentStyle={{ justifyContent: 'center', gap: Spacing.xl }}>
      <View style={{ alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.sm }}>
        <LinearGradient
          colors={[colors.gradientFrom, colors.gradientTo]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 64,
            height: 64,
            borderRadius: 22,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Ionicons name="pulse" size={30} color="#FFFFFF" />
        </LinearGradient>
        <View style={{ alignItems: 'center', gap: 4 }}>
          <AppText variant="title">{APP_NAME}</AppText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name="sparkles" size={12} color={colors.gold} />
            <AppText variant="caption" tone="secondary">
              {APP_TAGLINE}
            </AppText>
          </View>
        </View>
      </View>

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.lg }}>
        <TextField
          label="Email"
          icon="mail-outline"
          placeholder="you@example.com"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextField
          label="Password"
          icon="lock-closed-outline"
          placeholder="••••••••"
          password
          value={password}
          onChangeText={setPassword}
          error={error}
        />
        <AppButton label="Sign in" icon="log-in-outline" onPress={submit} />
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.lg, gap: 2 }}>
        <AppText variant="caption" tone="muted" style={{ marginBottom: 6 }}>
          Demo accounts · password {DEMO_PASSWORD}
        </AppText>
        <ListRow
          bare
          left={<Avatar name="Arjun Mehta" size={34} />}
          title="Member demo"
          subtitle={DEMO_MEMBER_EMAIL}
          chevron
          onPress={() => fillDemo(DEMO_MEMBER_EMAIL)}
        />
        <ListRow
          bare
          left={<Avatar name="Rajat Kapoor" size={34} />}
          title="Super Admin demo"
          subtitle={DEMO_ADMIN_EMAIL}
          chevron
          onPress={() => fillDemo(DEMO_ADMIN_EMAIL)}
        />
      </GlassCard>

      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
        <AppText variant="body" tone="secondary">
          Have a referral code?
        </AppText>
        <Pressable onPress={() => router.push('/sign-up')} style={({ pressed }) => pressed && { opacity: 0.6 }}>
          <AppText variant="body" tone="primary" weight="semibold">
            Create account
          </AppText>
        </Pressable>
      </View>
    </Screen>
  );
}
