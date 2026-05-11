import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { OptionItem } from './option-item';
import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';
import type { Option } from '@/types/onboarding';

type Props = {
  title: string;
  subtitle?: string;
  options: Option[];
  selectedValue: string | null;
  onSelect: (id: string) => void;
};

export function SingleSelectStep({ title, subtitle, options, selectedValue, onSelect }: Props) {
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
            selected={selectedValue === opt.id}
            onPress={() => onSelect(opt.id)}
            mode="single"
          />
        ))}
      </ScrollView>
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
    paddingBottom: 24,
  },
});
