import React, { useCallback, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { OT } from '@/constants/onboarding-theme';
import { BottomTabInset, Fonts } from '@/constants/theme';
import { useOnboardingContext } from '@/context/onboarding-context';
import { Affirmation, getAffirmationsByCategory, getShuffledAffirmations } from '@/data/affirmations';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

// Height of one "page" — full screen minus bottom tab bar
function usePageHeight() {
  const insets = useSafeAreaInsets();
  return SCREEN_H - insets.bottom - BottomTabInset;
}

// ─────────────────────────────────────────
// Crescent + geometric decoration (pure RN)
// ─────────────────────────────────────────
function Decoration() {
  return (
    <View style={deco.wrap} pointerEvents="none">
      <Text style={deco.crescent}>☽</Text>
    </View>
  );
}

const deco = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 0,
    right: 20,
    opacity: 0.07,
  },
  crescent: {
    fontSize: 180,
    color: OT.text,
  },
});

// ─────────────────────────────────────────
// Single affirmation page
// ─────────────────────────────────────────
type PageProps = {
  item: Affirmation;
  isFocused: boolean;
  isSaved: boolean;
  pageHeight: number;
  onShare: (a: Affirmation) => void;
  onSave: (id: string) => void;
};

function AffirmationPage({ item, isFocused, isSaved, pageHeight, onShare, onSave }: PageProps) {
  const heartScale = useSharedValue(1);

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  function handleSave() {
    heartScale.value = withSpring(1.4, { damping: 4 }, () => {
      heartScale.value = withSpring(1);
    });
    onSave(item.id);
  }

  return (
    <View style={[page.container, { height: pageHeight }]}>
      <Decoration />

      {/* Affirmation text — centered */}
      <View style={page.textWrap}>
        {isFocused ? (
          <Animated.View entering={FadeIn.duration(500)} exiting={FadeOut.duration(200)}>
            <Text style={page.affirmation}>{item.text}</Text>
            <Text style={page.reference}>{item.reference}</Text>
            {item.surah ? (
              <Text style={page.surah}>Surah {item.surah}</Text>
            ) : null}
          </Animated.View>
        ) : (
          <View>
            <Text style={page.affirmation}>{item.text}</Text>
            <Text style={page.reference}>{item.reference}</Text>
          </View>
        )}
      </View>

      {/* Category badge */}
      <View style={page.categoryBadge}>
        <Text style={page.categoryText}>{item.category}</Text>
      </View>

      {/* Action column — TikTok style, right side */}
      <View style={page.actions}>
        <Animated.View style={heartStyle}>
          <TouchableOpacity
            onPress={handleSave}
            style={page.actionBtn}
            activeOpacity={0.7}>
            <Text style={[page.actionIcon, isSaved && page.actionIconSaved]}>
              {isSaved ? '♥' : '♡'}
            </Text>
            <Text style={page.actionLabel}>Save</Text>
          </TouchableOpacity>
        </Animated.View>

        <TouchableOpacity
          onPress={() => onShare(item)}
          style={page.actionBtn}
          activeOpacity={0.7}>
          <Text style={page.actionIcon}>↑</Text>
          <Text style={page.actionLabel}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const page = StyleSheet.create({
  container: {
    width: SCREEN_W,
    backgroundColor: OT.background,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  textWrap: {
    paddingHorizontal: 36,
    paddingBottom: 60,
    alignItems: 'center',
    maxWidth: 360,
  },
  affirmation: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 26,
    fontWeight: '600',
    color: OT.text,
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 20,
  },
  reference: {
    fontSize: 13,
    color: OT.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  surah: {
    fontSize: 12,
    color: OT.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    opacity: 0.7,
  },
  categoryBadge: {
    position: 'absolute',
    bottom: 100,
    left: 24,
    backgroundColor: OT.surface,
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 14,
  },
  categoryText: {
    color: OT.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  actions: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    alignItems: 'center',
    gap: 24,
  },
  actionBtn: {
    alignItems: 'center',
    gap: 4,
  },
  actionIcon: {
    fontSize: 28,
    color: OT.text,
  },
  actionIconSaved: {
    color: '#E8736A',
  },
  actionLabel: {
    fontSize: 11,
    color: OT.textSecondary,
  },
});

// ─────────────────────────────────────────
// Streak bar at top
// ─────────────────────────────────────────
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function StreakBar({ name, streakGoal }: { name: string; streakGoal: string | null }) {
  const today = new Date().getDay();

  return (
    <View style={streak.container}>
      <View style={streak.left}>
        <Text style={streak.greeting} numberOfLines={1}>
          {name ? `As-salamu alaykum, ${name}` : 'As-salamu alaykum'}
        </Text>
        {streakGoal ? (
          <Text style={streak.goal}>Goal: {streakGoal} days</Text>
        ) : null}
      </View>

      <View style={streak.dots}>
        {DAYS.map((day, i) => {
          const isToday = i === today;
          const isPast = i < today;
          return (
            <View key={day} style={streak.cell}>
              <Text style={[streak.label, isToday && streak.labelToday]}>{day}</Text>
              <View
                style={[
                  streak.dot,
                  isToday && streak.dotToday,
                  isPast && streak.dotPast,
                ]}>
                {(isToday || isPast) ? (
                  <Text style={streak.check}>✓</Text>
                ) : null}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const streak = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: OT.background,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: OT.surface,
    gap: 8,
  },
  left: {
    gap: 2,
  },
  greeting: {
    fontFamily: Fonts?.serif ?? 'serif',
    fontSize: 15,
    fontWeight: '600',
    color: OT.text,
  },
  goal: {
    fontSize: 11,
    color: OT.textSecondary,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cell: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  label: {
    fontSize: 10,
    color: OT.textSecondary,
    fontWeight: '500',
  },
  labelToday: {
    color: OT.text,
    fontWeight: '700',
  },
  dot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: OT.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotToday: {
    backgroundColor: '#C4A882',
  },
  dotPast: {
    backgroundColor: '#5C4040',
  },
  check: {
    color: OT.text,
    fontSize: 11,
    fontWeight: '700',
  },
});

// ─────────────────────────────────────────
// Progress indicator (dots)
// ─────────────────────────────────────────
function ProgressDots({ total, current }: { total: number; current: number }) {
  // Only show max 7 dots — sliding window
  const window = 7;
  const start = Math.max(0, Math.min(current - 3, total - window));
  const indices = Array.from({ length: Math.min(window, total) }, (_, i) => start + i);

  return (
    <View style={dots.container}>
      {indices.map(i => (
        <View
          key={i}
          style={[
            dots.dot,
            i === current && dots.dotActive,
          ]}
        />
      ))}
    </View>
  );
}

const dots = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 12,
    top: '50%',
    gap: 5,
    transform: [{ translateY: -30 }],
    zIndex: 5,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: OT.surface,
    opacity: 0.6,
  },
  dotActive: {
    height: 16,
    backgroundColor: OT.textSecondary,
    opacity: 1,
  },
});

// ─────────────────────────────────────────
// Main screen
// ─────────────────────────────────────────
export default function HomeScreen() {
  const { data } = useOnboardingContext();
  const insets = useSafeAreaInsets();
  const pageHeight = SCREEN_H - insets.bottom - BottomTabInset;

  // Build feed: filter by user's categories if any, then shuffle
  const [affirmations] = useState<Affirmation[]>(() => {
    const filtered = getAffirmationsByCategory(data.categories);
    const shuffled = [...filtered];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    // Repeat to give the feed a long tail
    return [...shuffled, ...shuffled, ...shuffled];
  });

  const [focusedIndex, setFocusedIndex] = useState(0);
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setFocusedIndex(viewableItems[0].index ?? 0);
      }
    }
  ).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  function handleSave(id: string) {
    setSaved(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleShare(item: Affirmation) {
    await Share.share({
      message: `"${item.text}"\n\n— ${item.reference}\n\nShared from Islamic Affirmations`,
    });
  }

  const renderItem = useCallback(
    ({ item, index }: { item: Affirmation; index: number }) => (
      <AffirmationPage
        item={item}
        isFocused={index === focusedIndex}
        isSaved={saved.has(item.id)}
        pageHeight={pageHeight}
        onShare={handleShare}
        onSave={handleSave}
      />
    ),
    [focusedIndex, saved, pageHeight]
  );

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: pageHeight,
      offset: pageHeight * index,
      index,
    }),
    [pageHeight]
  );

  // Streak bar height to offset FlatList content
  const STREAK_HEIGHT = 90;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={OT.background} />

      <StreakBar name={data.name ?? ''} streakGoal={data.streakGoal} />

      <ProgressDots total={Math.min(affirmations.length, 33)} current={focusedIndex} />

      <FlatList
        data={affirmations}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={renderItem}
        pagingEnabled
        snapToInterval={pageHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={getItemLayout}
        initialNumToRender={3}
        maxToRenderPerBatch={5}
        windowSize={5}
        contentContainerStyle={{ paddingTop: STREAK_HEIGHT }}
        style={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: OT.background,
  },
  list: {
    flex: 1,
  },
});
