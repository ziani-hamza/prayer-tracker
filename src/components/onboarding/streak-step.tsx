import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ContinueButton } from './continue-button';
import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';

type Props = { onContinue: () => void };

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function StreakStep({ onContinue }: Props) {
  const todayIndex = new Date().getDay(); // 0 = Sunday

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.number}>1</Text>
        <Text style={styles.title}>Build a lasting daily{'\n'}affirmation routine</Text>

        <View style={styles.calendarCard}>
          <View style={styles.daysRow}>
            {DAYS.map((day, i) => {
              const isToday = i === todayIndex;
              return (
                <View key={day} style={styles.dayCell}>
                  <Text style={[styles.dayLabel, isToday && styles.dayLabelToday]}>{day}</Text>
                  <View style={[styles.dayCircle, isToday && styles.dayCircleToday]}>
                    {isToday ? <Text style={styles.checkMark}>✓</Text> : null}
                  </View>
                </View>
              );
            })}
          </View>
          <Text style={styles.calendarSubtext}>Build your streak, one day at a time</Text>
        </View>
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
    paddingHorizontal: 20,
    gap: 24,
  },
  number: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 96,
    fontWeight: '700',
    color: OT.text,
    lineHeight: 100,
  },
  title: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 26,
    fontWeight: '600',
    color: OT.text,
    textAlign: 'center',
    lineHeight: 36,
  },
  calendarCard: {
    backgroundColor: OT.surface,
    borderRadius: 16,
    padding: 20,
    width: '100%',
    gap: 12,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCell: {
    alignItems: 'center',
    gap: 8,
  },
  dayLabel: {
    color: OT.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  dayLabelToday: {
    color: OT.text,
    fontWeight: '700',
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: OT.surfaceSelected,
  },
  dayCircleToday: {
    backgroundColor: '#C4A882',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: OT.ctaText,
    fontSize: 16,
    fontWeight: '700',
  },
  calendarSubtext: {
    color: OT.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },
});
