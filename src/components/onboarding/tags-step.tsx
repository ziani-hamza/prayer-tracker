import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ContinueButton } from './continue-button';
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

export function TagsStep({ title, subtitle, options, selectedValues, onToggle, onContinue }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.tagsContainer}
        showsVerticalScrollIndicator={false}>
        {options.map(opt => {
          const selected = selectedValues.includes(opt.id);
          return (
            <TouchableOpacity
              key={opt.id}
              onPress={() => onToggle(opt.id)}
              activeOpacity={0.75}
              style={[styles.tag, selected && styles.tagSelected]}>
              {opt.emoji ? <Text style={styles.tagEmoji}>{opt.emoji}</Text> : null}
              <Text style={[styles.tagLabel, selected && styles.tagLabelSelected]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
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
    paddingBottom: 16,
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
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 10,
    paddingBottom: 16,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: OT.surface,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tagSelected: {
    backgroundColor: OT.surfaceSelected,
    borderColor: OT.text,
  },
  tagEmoji: {
    fontSize: 16,
  },
  tagLabel: {
    color: OT.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  tagLabelSelected: {
    color: OT.text,
  },
});
