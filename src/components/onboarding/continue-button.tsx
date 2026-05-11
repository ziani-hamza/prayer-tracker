import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { OT } from '@/constants/onboarding-theme';

type Props = {
  onPress: () => void;
  label?: string;
  disabled?: boolean;
};

export function ContinueButton({ onPress, label = 'Continue', disabled = false }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
      style={[
        styles.button,
        { marginBottom: insets.bottom + 16 },
        disabled && styles.disabled,
      ]}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 20,
    backgroundColor: OT.ctaBackground,
    borderRadius: 999,
    paddingVertical: 18,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
  label: {
    color: OT.ctaText,
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
