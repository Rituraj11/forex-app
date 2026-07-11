import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { AppText } from '@/components/ui/app-text';
import { AppButton } from '@/components/ui/app-button';
import { GlassCard } from '@/components/ui/glass-card';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { APP_NAME } from '@/constants/app';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';

export default function SignUpScreen() {
  const { colors } = useTheme();
  const { signUp, userByReferralCode } = useApp();

  const [referralCode, setReferralCode] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const referrer = referralCode.trim().length >= 4 ? userByReferralCode(referralCode) : undefined;
  const codeError =
    referralCode.trim().length >= 4 && !referrer ? 'No member found with this code.' : null;

  const submit = () => {
    setError(null);
    const result = signUp({ name, email, phone, password, referralCode });
    if (!result.ok) setError(result.error);
  };

  return (
    <Screen keyboard>
      <BackHeader title="Create account" />

      <GlassCard contentStyle={{ padding: Spacing.lg, flexDirection: 'row', gap: Spacing.md, alignItems: 'center' }}>
        <Ionicons name="information-circle-outline" size={20} color={colors.primary} />
        <AppText variant="caption" tone="secondary" style={{ flex: 1 }}>
          {APP_NAME} is invite-only. You can join only with a referral code from an existing
          member.
        </AppText>
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.lg }}>
        <TextField
          label="Referral code"
          icon="ticket-outline"
          placeholder="FX-XXXXX"
          autoCapitalize="characters"
          value={referralCode}
          onChangeText={setReferralCode}
          error={codeError}
          hint={referrer ? `✓ Referred by ${referrer.name}` : 'Ask your referrer for their code'}
        />
        <TextField
          label="Full name"
          icon="person-outline"
          placeholder="Your name"
          autoComplete="name"
          value={name}
          onChangeText={setName}
        />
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
          label="Phone"
          icon="call-outline"
          placeholder="+91 XXXXX XXXXX"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <TextField
          label="Password"
          icon="lock-closed-outline"
          placeholder="At least 6 characters"
          password
          value={password}
          onChangeText={setPassword}
          error={error}
        />
        <AppButton label="Create account" icon="person-add-outline" onPress={submit} />
        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <AppText variant="caption" tone="muted">
            You join as a Member. Roles are managed by admins.
          </AppText>
        </View>
      </GlassCard>
    </Screen>
  );
}
