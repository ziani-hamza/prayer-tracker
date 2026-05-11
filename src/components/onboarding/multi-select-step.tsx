import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ContinueButton } from './continue-button';
import { OptionItem } from './option-item';
import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';
import type { Option } from '@/types/onboarding';

type Props = {
  title: string;
  subtitle?: string;
  options: Option[];
  selectedValues: string[];
  onToggle: (id: string) => void;
  onContinue: () => void;
};

export function MultiSelectStep({
  title,
  subtitle,
  options,
  selectedValues,
  onToggle,
  onContinue,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}>
        {options.map(opt => (
          <OptionItem
            key={opt.id}
            label={opt.label}
            emoji={opt.emoji}
            selected={selectedValues.includes(opt.id)}
            onPress={() => onToggle(opt.id)}
            mode="multi"
          />
        ))}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      <ContinueButton onPress={onContinue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    gap: 10,
  },
  title: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 28,
    fontWeight: '700',
    color: OT.text,
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 15,
    color: OT.textSecondary,
    lineHeight: 22,
  },
  scroll: {
    flex: 1,
  },
  list: {
    paddingBottom: 8,
  },
  bottomSpacer: {
    height: 8,
  },
});
