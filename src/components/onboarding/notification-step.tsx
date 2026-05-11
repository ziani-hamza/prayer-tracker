import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ContinueButton } from './continue-button';
import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';

type TimeRange = { id: string; label: string; start: string; end: string };

const TIME_RANGES: TimeRange[] = [
  { id: 'morning', label: 'Morning', start: '06:00', end: '09:00' },
  { id: 'daytime', label: 'Daytime', start: '09:00', end: '17:00' },
  { id: 'evening', label: 'Evening', start: '17:00', end: '21:00' },
  { id: 'night', label: 'Night', start: '21:00', end: '23:00' },
];

type Props = {
  count: number;
  timeStart: string;
  timeEnd: string;
  onCountChange: (n: number) => void;
  onTimeStartChange: (t: string) => void;
  onTimeEndChange: (t: string) => void;
  onContinue: () => void;
};

export function NotificationStep({
  count,
  timeStart,
  timeEnd,
  onCountChange,
  onTimeStartChange,
  onTimeEndChange,
  onContinue,
}: Props) {
  const selectedRangeId =
    TIME_RANGES.find(r => r.start === timeStart && r.end === timeEnd)?.id ?? null;

  function selectRange(range: TimeRange) {
    onTimeStartChange(range.start);
    onTimeEndChange(range.end);
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Get affirmations{'\n'}throughout the day</Text>
        <Text style={styles.subtitle}>
          Reading affirmations regularly will help you reach your goals
        </Text>

        <View style={styles.notificationPreview}>
          <View style={styles.previewIcon}>
            <Text style={styles.previewIconText}>☽</Text>
          </View>
          <View style={styles.previewText}>
            <Text style={styles.previewApp}>Islamic Affirmations</Text>
            <Text style={styles.previewMessage}>My heart finds rest in the remembrance of Allah</Text>
          </View>
          <Text style={styles.previewTime}>Now</Text>
        </View>

        <View style={styles.countCard}>
          <Text style={styles.cardLabel}>How many</Text>
          <View style={styles.countRow}>
            <TouchableOpacity
              onPress={() => count > 1 && onCountChange(count - 1)}
              style={styles.countButton}
              activeOpacity={0.7}>
              <Text style={styles.countButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.countValue}>{count}x</Text>
            <TouchableOpacity
              onPress={() => count < 20 && onCountChange(count + 1)}
              style={styles.countButton}
              activeOpacity={0.7}>
              <Text style={styles.countButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.timeCard}>
          <View style={styles.timeRow}>
            {TIME_RANGES.map(range => (
              <TouchableOpacity
                key={range.id}
                onPress={() => selectRange(range)}
                activeOpacity={0.75}
                style={[styles.timeChip, selectedRangeId === range.id && styles.timeChipSelected]}>
                <Text
                  style={[
                    styles.timeChipLabel,
                    selectedRangeId === range.id && styles.timeChipLabelSelected,
                  ]}>
                  {range.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <ContinueButton onPress={onContinue} label="Allow Notifications" />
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
  notificationPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: OT.surface,
    borderRadius: 14,
    padding: 14,
    gap: 12,
  },
  previewIcon: {
    width: 44,
    height: 44,
    backgroundColor: OT.surfaceSelected,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewIconText: {
    fontSize: 22,
  },
  previewText: {
    flex: 1,
  },
  previewApp: {
    color: OT.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  previewMessage: {
    color: OT.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  previewTime: {
    color: OT.textSecondary,
    fontSize: 12,
  },
  countCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: OT.surface,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  cardLabel: {
    color: OT.text,
    fontSize: 16,
    fontWeight: '500',
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  countButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: OT.surfaceSelected,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countButtonText: {
    color: OT.text,
    fontSize: 22,
    fontWeight: '300',
    lineHeight: 28,
  },
  countValue: {
    color: OT.text,
    fontSize: 18,
    fontWeight: '600',
    minWidth: 36,
    textAlign: 'center',
  },
  timeCard: {
    backgroundColor: OT.surface,
    borderRadius: 14,
    padding: 16,
  },
  timeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timeChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: OT.surfaceSelected,
  },
  timeChipSelected: {
    backgroundColor: OT.text,
  },
  timeChipLabel: {
    color: OT.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  timeChipLabelSelected: {
    color: OT.ctaText,
    fontWeight: '600',
  },
});
