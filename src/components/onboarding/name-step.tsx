import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { ContinueButton } from './continue-button';
import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';

type Props = {
  value: string;
  onChange: (v: string) => void;
  onContinue: () => void;
};

export function NameStep({ value, onChange, onContinue }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>What would you like{'\n'}to be called?</Text>
        <Text style={styles.subtitle}>Your name will appear in your affirmations</Text>

        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange}
          placeholder="Your name"
          placeholderTextColor={OT.inputPlaceholder}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => value.trim() && onContinue()}
          autoCapitalize="words"
          autoCorrect={false}
        />
      </View>

      <ContinueButton
        onPress={onContinue}
        disabled={!value.trim()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 16,
  },
  title: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 30,
    fontWeight: '700',
    color: OT.text,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: OT.textSecondary,
    lineHeight: 24,
  },
  input: {
    backgroundColor: OT.inputBackground,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 20,
    fontSize: 17,
    color: OT.text,
    marginTop: 8,
  },
});
