# Islamic Affirmations App — Project Guide for Claude

## What this app is

A Muslim daily affirmation app for iOS/Android built in **English**. Users get a personalized feed of first-person Quranic affirmations (e.g. "In the remembrance of Allah, my heart finds its true peace — Quran 13:28") displayed in a full-screen TikTok-style vertical swipe feed. The app has a complete ~33-step onboarding wizard and a subscription paywall via RevenueCat.

Inspired by the "I Am" affirmation app (iOS).

---

## Tech stack

| Layer | Version |
|---|---|
| Expo SDK | 55 |
| React Native | 0.83.4 |
| React | 19.2.0 |
| expo-router | ~55.0.12 |
| react-native-reanimated | 4.2.1 |
| react-native-purchases (RevenueCat) | ^10.1.0 |
| @react-native-async-storage/async-storage | 2.2.0 |

This is a **bare workflow** — the `ios/` folder exists and native modules require `pod install`.

---

## Critical architecture note: no Stack navigator at root

`src/app/_layout.tsx` uses `NativeTabs` from `expo-router/unstable-native-tabs` **directly** — there is no wrapping Stack navigator. This means you **cannot** navigate to `/onboarding` as a file route. Instead, onboarding is rendered conditionally:

```
_layout.tsx:
  if showOnboarding → <OnboardingScreen onComplete=... />
  else              → <AppTabs />
```

The `onboarding_complete` flag is stored in AsyncStorage. Never try to use `router.push('/onboarding')` — it will not work.

---

## Path alias

`@/*` maps to `./src/*`. Always use this alias in imports, never relative paths like `../../constants`.

---

## Design system

The app uses two separate theme files:

### `src/constants/onboarding-theme.ts` — `OT`
Islamic warm brown dark palette. **Used everywhere** — onboarding AND main app screens. The app is always dark; it ignores system color scheme.

```typescript
OT.background       = '#3D2B2B'   // dark warm brown
OT.surface          = '#4D3535'   // slightly lighter
OT.surfaceSelected  = '#5C3D3D'   // selected/hover state
OT.text             = '#F5EDD6'   // cream/off-white
OT.textSecondary    = '#C4A882'   // muted gold
OT.ctaBackground    = '#F5EDD6'   // CTA button bg (cream)
OT.ctaText          = '#2A1A1A'   // CTA button text (near black)
OT.inputPlaceholder = '#8A6A5A'
```

### `src/constants/theme.ts` — `Colors`, `Fonts`, `BottomTabInset`
Legacy system-colors file from the Expo boilerplate. `Fonts.serif` = `ui-serif` on iOS (the primary font for affirmation text and headings). `BottomTabInset` = 50px on iOS.

---

## File map

```
src/
├── app/
│   ├── _layout.tsx          ← Root: AsyncStorage check, RevenueCat init, renders onboarding or tabs
│   ├── index.tsx            ← Home tab: TikTok-style vertical pager (main affirmation feed)
│   ├── explore.tsx          ← Explore tab: STILL BOILERPLATE — needs to be replaced
│   └── onboarding.tsx       ← 33-step wizard shell (STEPS array + handleNext/Back/Skip)
│
├── components/
│   ├── app-tabs.tsx         ← NativeTabs with Home + Explore tabs
│   └── onboarding/
│       ├── onboarding-header.tsx   ← Animated progress bar + back + skip
│       ├── continue-button.tsx     ← Full-width cream pill CTA
│       ├── option-item.tsx         ← Single/multi select row with radio/checkbox
│       ├── welcome-step.tsx        ← Step 0: crescent + "Get Started"
│       ├── info-step.tsx           ← Static text screens between questions
│       ├── name-step.tsx           ← TextInput step
│       ├── single-select-step.tsx  ← Auto-advances after 300ms on selection
│       ├── multi-select-step.tsx   ← Multi-pick + Continue button
│       ├── tags-step.tsx           ← Pill chip multi-select (categories)
│       ├── streak-step.tsx         ← 7-day week calendar display
│       ├── notification-step.tsx   ← Count +/- and time range presets
│       └── paywall-step.tsx        ← RevenueCat integration (getOfferings + purchasePackage)
│
├── context/
│   └── onboarding-context.tsx  ← OnboardingProvider: data + setField<K> + resetData
│
├── data/
│   └── affirmations.ts      ← 33 Quranic first-person affirmations with references + categories
│
├── types/
│   └── onboarding.ts        ← OnboardingData type + StepConfig discriminated union
│
└── constants/
    ├── onboarding-theme.ts  ← OT palette (dark warm brown)
    └── theme.ts             ← Fonts, Colors, BottomTabInset, Spacing
```

---

## Onboarding flow

33 steps defined in `STEPS` array in `src/app/onboarding.tsx`:

0. Welcome  
1. Name (skippable)  
2. Gender (single-select, skippable)  
3. Source / how heard about us (single-select)  
4. Goals to improve (multi-select, skippable)  
5–6. Info screens about affirmations  
7. Familiarity with affirmations (single-select, skippable)  
8. Habit helpers (multi-select, skippable)  
9. Brain science single-select (skippable)  
10. Things to change (multi-select, skippable)  
11. Avoiding (multi-select, skippable)  
12. Hard to let go (multi-select, skippable)  
13. Info screen (21-day results)  
14. Self-care barriers (multi-select, skippable)  
15. Mental health methods (multi-select, skippable)  
16. Goals with app (multi-select, skippable)  
17. Cause of feelings (multi-select, skippable)  
18–19. Info screens (statistics)  
20. Life vision (single-select, skippable)  
21. Manifestation belief (single-select, skippable)  
22. Practice method (multi-select, skippable)  
23. Info screen (personalized affirmations)  
24. Tags / categories (14 Islamic themes: Sabr, Tawakkul, Gratitude, etc.)  
25. Streak calendar display  
26. Streak goal (3/7/21 days, skippable)  
27. Notifications (count + time range)  
28. Alarm (single-select, skippable)  
29. Professional situation (single-select, skippable)  
30. Relationship status (single-select, skippable)  
31. Info (dhikr/du'a collection)  
32. Paywall  

`onboarding_complete = 'true'` written to AsyncStorage when last step completes.

---

## OnboardingData fields saved to context

| Field | Type | Saved by step |
|---|---|---|
| name | string | Step 1 |
| gender | string\|null | Step 2 |
| source | string\|null | Step 3 |
| goals_improve | string[] | Step 4 |
| familiarity | string\|null | Step 7 |
| habit_helpers | string[] | Step 8 |
| brain_science | string\|null | Step 9 |
| things_to_change | string[] | Step 10 |
| avoiding | string[] | Step 11 |
| hard_to_let_go | string[] | Step 12 |
| self_care_barriers | string[] | Step 14 |
| mental_health | string[] | Step 15 |
| goals_with_app | string[] | Step 16 |
| cause_of_feelings | string[] | Step 17 |
| life_vision | string\|null | Step 20 |
| manifestation | string\|null | Step 21 |
| practice_method | string[] | Step 22 |
| categories | string[] | Step 24 |
| streakGoal | string\|null | Step 26 |
| notificationCount | number | Step 27 |
| notificationTimeStart | string | Step 27 |
| notificationTimeEnd | string | Step 27 |
| alarm | string\|null | Step 28 |
| professional_situation | string\|null | Step 29 |
| relationship_status | string\|null | Step 30 |

---

## Main feed (index.tsx)

- `FlatList` with `pagingEnabled` + `snapToInterval={pageHeight}` — one affirmation per page
- `pageHeight = SCREEN_H - insets.bottom - BottomTabInset`
- Streak bar fixed at top (overlaid, paddingTop on FlatList contentContainerStyle)
- Right-side action column: heart save toggle + share (TikTok layout)
- Vertical dot progress indicator right edge
- Category badge bottom-left per card
- Feed is filtered by `data.categories` from onboarding context, then shuffled, then tripled for a long tail

---

## RevenueCat

- Package: `react-native-purchases` ^10.1.0 (installed, native — requires pod install)
- Initialized in `_layout.tsx` useEffect: `Purchases.configure({ apiKey: REVENUECAT_API_KEY })`
- API keys are placeholders — `appl_REPLACE_WITH_YOUR_IOS_KEY` must be replaced with real key
- `paywall-step.tsx` calls `Purchases.getOfferings()` → `purchasePackage(pkg)`
- Gracefully degrades if no offerings configured (dev/sandbox mode)

---

## Affirmations data

`src/data/affirmations.ts` — 33 entries, each with:
- `id`, `text` (first-person English), `reference` (e.g. "Quran 13:28"), `surah?`, `category`
- Categories align with onboarding tag options: Sabr, Tawakkul, Gratitude, Inner Peace, Forgiveness, Dua, Family, Health, Success, Quran, Morning, Evening, Niyyah, Confidence
- `getAffirmationsByCategory(categories)` — filters by array of categories
- `getShuffledAffirmations()` — returns shuffled copy

---

## Resetting onboarding (dev)

Add this line temporarily in `_layout.tsx` useEffect to re-show onboarding:
```typescript
await AsyncStorage.removeItem('onboarding_complete');
```

---

## Running the app

```bash
# Start Metro
npx expo start --ios

# After installing any new native module
cd ios && pod install && cd ..
npx expo run:ios
```
