import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { View } from 'react-native';

import { BackHeader } from '@/components/back-header';
import { AppText } from '@/components/ui/app-text';
import { AppButton } from '@/components/ui/app-button';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/ui/glass-card';
import { IconBadge } from '@/components/ui/icon-badge';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/context/theme-context';
import { formatDate, maskAccount } from '@/lib/format';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { currentUser, updateProfile, setBankAccount } = useApp();

  const [name, setName] = useState(currentUser?.name ?? '');
  const [phone, setPhone] = useState(currentUser?.phone ?? '');
  const [saved, setSaved] = useState(false);

  const [editingBank, setEditingBank] = useState(false);
  const [holderName, setHolderName] = useState(currentUser?.bank?.holderName ?? '');
  const [bankName, setBankName] = useState(currentUser?.bank?.bankName ?? '');
  const [accountNumber, setAccountNumber] = useState(currentUser?.bank?.accountNumber ?? '');
  const [ifsc, setIfsc] = useState(currentUser?.bank?.ifsc ?? '');
  const [bankError, setBankError] = useState<string | null>(null);
  const [bankSaved, setBankSaved] = useState(false);

  if (!currentUser) return null;

  const saveProfile = () => {
    updateProfile({ name: name.trim() || currentUser.name, phone: phone.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const saveBank = () => {
    setBankError(null);
    if (!holderName.trim() || !bankName.trim()) {
      setBankError('Please fill in the account holder and bank name.');
      return;
    }
    if (!/^\d{9,18}$/.test(accountNumber.trim())) {
      setBankError('Account number should be 9–18 digits.');
      return;
    }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc.trim().toUpperCase())) {
      setBankError('IFSC looks invalid (e.g. HDFC0001204).');
      return;
    }
    setBankAccount({
      holderName: holderName.trim(),
      bankName: bankName.trim(),
      accountNumber: accountNumber.trim(),
      ifsc: ifsc.trim().toUpperCase(),
    });
    setEditingBank(false);
    setBankSaved(true);
    setTimeout(() => setBankSaved(false), 2000);
  };

  return (
    <Screen keyboard>
      <BackHeader title="Profile" />

      <GlassCard strong contentStyle={{ padding: Spacing.xl, alignItems: 'center', gap: Spacing.sm }}>
        <Avatar name={currentUser.name} size={68} />
        <AppText variant="title" style={{ marginTop: Spacing.sm }}>
          {currentUser.name}
        </AppText>
        <AppText variant="caption" tone="secondary">
          {currentUser.email}
        </AppText>
        <View style={{ flexDirection: 'row', gap: Spacing.sm, marginTop: 4 }}>
          <Badge
            label={currentUser.role === 'super_admin' ? 'Super Admin' : 'Member'}
            tone={currentUser.role === 'super_admin' ? 'gold' : 'primary'}
          />
          <Badge label={`Joined ${formatDate(currentUser.joinedAt)}`} tone="neutral" />
        </View>
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.lg }}>
        <AppText variant="heading">Personal details</AppText>
        <TextField label="Full name" icon="person-outline" value={name} onChangeText={setName} />
        <TextField
          label="Email"
          icon="mail-outline"
          value={currentUser.email}
          editable={false}
          hint="Email cannot be changed."
        />
        <TextField
          label="Phone"
          icon="call-outline"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <AppButton
          label={saved ? 'Saved' : 'Save changes'}
          icon={saved ? 'checkmark' : 'save-outline'}
          onPress={saveProfile}
        />
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.xl, gap: Spacing.lg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <AppText variant="heading">Bank account</AppText>
          {bankSaved && <Badge label="Saved" tone="success" />}
        </View>

        {currentUser.bank && !editingBank ? (
          <View style={{ gap: Spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
              <IconBadge
                icon="business-outline"
                color={colors.primary}
                background={colors.primarySoft}
              />
              <View style={{ flex: 1, gap: 2 }}>
                <AppText variant="heading" style={{ fontSize: 14 }}>
                  {currentUser.bank.bankName}
                </AppText>
                <AppText variant="caption" tone="muted">
                  {maskAccount(currentUser.bank.accountNumber)} · {currentUser.bank.ifsc}
                </AppText>
                <AppText variant="caption" tone="muted">
                  {currentUser.bank.holderName}
                </AppText>
              </View>
            </View>
            <AppButton
              label="Edit bank account"
              variant="glass"
              small
              icon="create-outline"
              onPress={() => setEditingBank(true)}
            />
          </View>
        ) : !currentUser.bank && !editingBank ? (
          <View style={{ gap: Spacing.md, alignItems: 'center', paddingVertical: Spacing.sm }}>
            <Ionicons name="card-outline" size={30} color={colors.textMuted} />
            <AppText variant="caption" tone="muted" style={{ textAlign: 'center', maxWidth: 260 }}>
              Add a bank account to receive withdrawals and manage transactions.
            </AppText>
            <AppButton
              label="Add bank account"
              icon="add"
              small
              onPress={() => setEditingBank(true)}
              style={{ alignSelf: 'stretch' }}
            />
          </View>
        ) : (
          <View style={{ gap: Spacing.lg }}>
            <TextField
              label="Account holder name"
              icon="person-outline"
              value={holderName}
              onChangeText={setHolderName}
            />
            <TextField
              label="Bank name"
              icon="business-outline"
              value={bankName}
              onChangeText={setBankName}
            />
            <TextField
              label="Account number"
              icon="card-outline"
              keyboardType="number-pad"
              value={accountNumber}
              onChangeText={setAccountNumber}
            />
            <TextField
              label="IFSC code"
              icon="pricetag-outline"
              autoCapitalize="characters"
              value={ifsc}
              onChangeText={setIfsc}
              error={bankError}
            />
            <View style={{ flexDirection: 'row', gap: Spacing.md }}>
              <AppButton label="Save account" small onPress={saveBank} style={{ flex: 1 }} />
              <AppButton
                label="Cancel"
                variant="glass"
                small
                onPress={() => {
                  setEditingBank(false);
                  setBankError(null);
                }}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        )}
      </GlassCard>

      <GlassCard contentStyle={{ padding: Spacing.lg, flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
        <IconBadge icon="ticket-outline" color={colors.violet} background={colors.violetSoft} />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="caption" tone="muted">
            Your referral code
          </AppText>
          <AppText variant="heading">{currentUser.referralCode}</AppText>
        </View>
      </GlassCard>
    </Screen>
  );
}
