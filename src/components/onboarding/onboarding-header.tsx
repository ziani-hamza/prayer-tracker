import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { OT } from '@/constants/onboarding-theme';

type Props = {
  progressPercent: number;
  onSkip?: () => void;
  onBack?: () => void;
  showBack: boolean;
};

export function OnboardingHeader({ progressPercent, onSkip, onBack, showBack }: Props) {
  const insets = useSafeAreaInsets();
  const progress = useSharedValue(progressPercent);

  React.useEffect(() => {
    progress.value = withTiming(progressPercent, { duration: 300 });
  }, [progressPercent]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <View style={styles.row}>
        <View style={styles.backPlaceholder}>
          {showBack && onBack ? (
            <TouchableOpacity onPress={onBack} hitSlop={12}>
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, progressStyle]} />
          </View>
        </View>

        <View style={styles.skipPlaceholder}>
          {onSkip ? (
            <TouchableOpacity onPress={onSkip} hitSlop={12}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backPlaceholder: {
    width: 32,
    alignItems: 'flex-start',
  },
  backIcon: {
    color: OT.text,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '300',
  },
  progressContainer: {
    flex: 1,
  },
  progressTrack: {
    height: 3,
    backgroundColor: OT.progressTrack,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: OT.progressFill,
    borderRadius: 2,
  },
  skipPlaceholder: {
    width: 40,
    alignItems: 'flex-end',
  },
  skipText: {
    color: OT.text,
    fontSize: 15,
    opacity: 0.8,
  },
});
