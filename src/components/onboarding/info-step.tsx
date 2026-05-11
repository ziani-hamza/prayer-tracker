import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ContinueButton } from './continue-button';
import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';

type Props = {
  text: string;
  subtext?: string;
  onContinue: () => void;
};

export function InfoStep({ text, subtext, onContinue }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.text}>{text}</Text>
        {subtext ? <Text style={styles.subtext}>{subtext}</Text> : null}
      </View>
      <ContinueButton onPress={onContinue} />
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
    paddingHorizontal: 36,
    gap: 20,
  },
  text: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 28,
    fontWeight: '600',
    color: OT.text,
    textAlign: 'center',
    lineHeight: 40,
  },
  subtext: {
    fontSize: 16,
    color: OT.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
