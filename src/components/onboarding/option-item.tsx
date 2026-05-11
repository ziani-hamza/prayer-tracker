import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { OT } from '@/constants/onboarding-theme';

type Props = {
  label: string;
  emoji?: string;
  selected: boolean;
  onPress: () => void;
  mode: 'single' | 'multi';
};

export function OptionItem({ label, emoji, selected, onPress, mode }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={[styles.container, selected && styles.selected]}>
      <View style={styles.left}>
        {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
        <Text style={styles.label}>{label}</Text>
      </View>

      {mode === 'multi' ? (
        <View style={[styles.checkCircle, selected && styles.checkCircleSelected]}>
          {selected ? <Text style={styles.checkMark}>✓</Text> : null}
        </View>
      ) : (
        <View style={[styles.radioCircle, selected && styles.radioCircleSelected]}>
          {selected ? <View style={styles.radioInner} /> : null}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: OT.surface,
    borderRadius: 12,
    paddingVertical: 17,
    paddingHorizontal: 20,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  selected: {
    backgroundColor: OT.surfaceSelected,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  emoji: {
    fontSize: 20,
  },
  label: {
    color: OT.text,
    fontSize: 16,
    flex: 1,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: OT.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleSelected: {
    borderColor: OT.text,
    backgroundColor: OT.text,
  },
  checkMark: {
    color: OT.ctaText,
    fontSize: 13,
    fontWeight: '700',
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: OT.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleSelected: {
    borderColor: OT.text,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: OT.text,
  },
});
