import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Purchases, { PurchasesPackage } from 'react-native-purchases';

import { OT } from '@/constants/onboarding-theme';
import { Fonts } from '@/constants/theme';

type Props = {
  onStartTrial: () => void;
  onSkip: () => void;
};

const BENEFITS = [
  { emoji: '🌙', text: 'Unlimited Quranic affirmations' },
  { emoji: '📿', text: 'Guided dhikr & du\'a sessions' },
  { emoji: '📊', text: 'Track your spiritual growth' },
];

export function PaywallStep({ onStartTrial, onSkip }: Props) {
  const insets = useSafeAreaInsets();
  const [pkg, setPkg] = useState<PurchasesPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Purchases.getOfferings()
      .then(offerings => {
        const annual = offerings.current?.annual;
        const weekly = offerings.current?.weekly;
        const monthly = offerings.current?.monthly;
        // Prefer annual, fallback to monthly, weekly, or first available
        const chosen = annual ?? monthly ?? weekly ?? offerings.current?.availablePackages[0] ?? null;
        setPkg(chosen);
      })
      .catch(() => {
        // No offerings configured yet — fall through to free-trial UI
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleStartTrial() {
    if (!pkg) {
      // No package configured — just proceed (dev / sandbox)
      onStartTrial();
      return;
    }

    try {
      setPurchasing(true);
      setError(null);
      await Purchases.purchasePackage(pkg);
      onStartTrial();
    } catch (e: any) {
      if (!e.userCancelled) {
        setError('Purchase failed. Please try again.');
      }
    } finally {
      setPurchasing(false);
    }
  }

  // Derive price string from the package if available
  const priceString = pkg?.product?.priceString ?? null;
  const introPrice = pkg?.product?.introPrice?.priceString ?? null;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 16 }]}>
      <View style={styles.content}>
        <Text style={styles.crescent}>☽</Text>
        <Text style={styles.title}>Start your 7-day{'\n'}free trial</Text>
        <Text style={styles.subtitle}>
          {introPrice
            ? `${introPrice} for 7 days, then ${priceString ?? ''}`
            : 'Full access to all features. Cancel anytime.'}
        </Text>

        <View style={styles.benefitsList}>
          {BENEFITS.map((b, i) => (
            <View key={i} style={styles.benefitRow}>
              <Text style={styles.benefitEmoji}>{b.emoji}</Text>
              <Text style={styles.benefitText}>{b.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.timeline}>
          <View style={styles.timelineRow}>
            <View style={styles.timelineDot} />
            <View>
              <Text style={styles.timelineTitle}>Today — Start your journey</Text>
              <Text style={styles.timelineDesc}>7 days of full access, completely free</Text>
            </View>
          </View>
          <View style={styles.timelineConnector} />
          <View style={styles.timelineRow}>
            <View style={styles.timelineDot} />
            <View>
              <Text style={styles.timelineTitle}>Day 6 — Trial reminder</Text>
              <Text style={styles.timelineDesc}>We'll remind you before your trial ends</Text>
            </View>
          </View>
          <View style={styles.timelineConnector} />
          <View style={styles.timelineRow}>
            <View style={styles.timelineDot} />
            <View>
              <Text style={styles.timelineTitle}>Day 7 — Keep growing</Text>
              <Text style={styles.timelineDesc}>Continue or cancel — your choice</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity
          onPress={handleStartTrial}
          activeOpacity={0.85}
          style={styles.trialButton}
          disabled={purchasing || loading}>
          {purchasing || loading ? (
            <ActivityIndicator color={OT.ctaText} />
          ) : (
            <Text style={styles.trialLabel}>Start Free Trial</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onSkip} activeOpacity={0.7} disabled={purchasing}>
          <Text style={styles.skipText}>Continue without subscription</Text>
        </TouchableOpacity>

        <Text style={styles.legalText}>
          {priceString
            ? `${priceString} · Auto-renews · Cancel anytime`
            : 'Auto-renews · Cancel anytime'}
        </Text>
      </View>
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
    paddingHorizontal: 24,
    paddingTop: 20,
    gap: 20,
    alignItems: 'center',
  },
  crescent: {
    fontSize: 48,
  },
  title: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 30,
    fontWeight: '700',
    color: OT.text,
    textAlign: 'center',
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: OT.textSecondary,
    textAlign: 'center',
  },
  benefitsList: {
    width: '100%',
    gap: 12,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: OT.surface,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  benefitEmoji: {
    fontSize: 22,
  },
  benefitText: {
    color: OT.text,
    fontSize: 15,
    flex: 1,
  },
  timeline: {
    width: '100%',
    paddingHorizontal: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: OT.text,
    marginTop: 4,
  },
  timelineConnector: {
    width: 2,
    height: 20,
    backgroundColor: OT.surface,
    marginLeft: 5,
  },
  timelineTitle: {
    color: OT.text,
    fontSize: 14,
    fontWeight: '600',
  },
  timelineDesc: {
    color: OT.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  footer: {
    paddingHorizontal: 20,
    gap: 12,
    alignItems: 'center',
  },
  errorText: {
    color: '#E8736A',
    fontSize: 13,
    textAlign: 'center',
  },
  trialButton: {
    width: '100%',
    backgroundColor: OT.ctaBackground,
    borderRadius: 999,
    paddingVertical: 18,
    alignItems: 'center',
  },
  trialLabel: {
    color: OT.ctaText,
    fontSize: 17,
    fontWeight: '700',
  },
  skipText: {
    color: OT.textSecondary,
    fontSize: 15,
    textDecorationLine: 'underline',
  },
  legalText: {
    color: OT.inputPlaceholder,
    fontSize: 12,
  },
});
