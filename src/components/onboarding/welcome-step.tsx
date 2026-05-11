import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ContinueButton } from './continue-button';
import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';

type Props = { onContinue: () => void };

export function WelcomeStep({ onContinue }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 40 }]}>
      <View style={styles.content}>
        <Text style={styles.crescent}>☽</Text>
        <Text style={styles.title}>Islamic Affirmations</Text>
        <Text style={styles.subtitle}>Transform your mindset with the{'\n'}power of Islamic reminders</Text>

        <View style={styles.socialProof}>
          <Text style={styles.stars}>★★★★★</Text>
          <Text style={styles.socialText}>+50,000 Muslims transformed their mindset</Text>
        </View>
      </View>

      <ContinueButton onPress={onContinue} label="Get Started" />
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 16,
  },
  crescent: {
    fontSize: 72,
    marginBottom: 8,
  },
  title: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 34,
    fontWeight: '700',
    color: OT.text,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 17,
    color: OT.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
  },
  socialProof: {
    alignItems: 'center',
    gap: 6,
    marginTop: 24,
  },
  stars: {
    color: OT.text,
    fontSize: 18,
    letterSpacing: 2,
  },
  socialText: {
    color: OT.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },
});
