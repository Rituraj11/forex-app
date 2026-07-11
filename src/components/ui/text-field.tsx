import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { FontFamily, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/context/theme-context';

interface TextFieldProps extends TextInputProps {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  error?: string | null;
  hint?: string | null;
  password?: boolean;
}

export function TextField({
  label,
  icon,
  error,
  hint,
  password = false,
  style,
  ...inputProps
}: TextFieldProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(password);

  const borderColor = error ? colors.danger : focused ? colors.primaryBorder : colors.surfaceBorder;

  return (
    <View style={{ gap: 6 }}>
      {label && (
        <AppText variant="label" tone="secondary">
          {label}
        </AppText>
      )}
      <View
        style={[
          styles.field,
          { backgroundColor: colors.inputBg, borderColor, borderRadius: Radius.md },
        ]}>
        {icon && <Ionicons name={icon} size={18} color={focused ? colors.primary : colors.textMuted} />}
        <TextInput
          {...inputProps}
          secureTextEntry={hidden}
          onFocus={(e) => {
            setFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            inputProps.onBlur?.(e);
          }}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.text, fontFamily: FontFamily.medium }, style]}
        />
        {password && (
          <Ionicons
            name={hidden ? 'eye-off-outline' : 'eye-outline'}
            size={18}
            color={colors.textMuted}
            onPress={() => setHidden((h) => !h)}
          />
        )}
      </View>
      {error ? (
        <AppText variant="caption" tone="danger">
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" tone="muted">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
    height: 52,
  },
  input: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 0,
    height: '100%',
  },
});
