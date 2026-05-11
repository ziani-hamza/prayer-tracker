# Next Steps — Islamic Affirmations App

> Open this file in a new Claude Code session alongside CLAUDE.md.
> CLAUDE.md has the full project context. This file lists what needs to be built next, in priority order.

---

## 1. Run pod install (REQUIRED before testing)

`react-native-purchases` is a native module installed but not yet linked.

```bash
cd ios && pod install && cd ..
npx expo run:ios
```

Do this before running the app — without it, RevenueCat will crash on launch.

---

## 2. Replace placeholder RevenueCat API key

In `src/app/_layout.tsx` line ~9, replace:
```typescript
'appl_REPLACE_WITH_YOUR_IOS_KEY'
```
with the real iOS public SDK key from the RevenueCat dashboard (Settings → API Keys).

See CLAUDE.md "RevenueCat" section for the full dashboard setup steps (App Store Connect subscription product + entitlements + offerings).

---

## 3. Add real push notifications (expo-notifications)

The `NotificationStep` component (`src/components/onboarding/notification-step.tsx`) has a complete UI (count picker, time range chips, "Allow Notifications" CTA) but **does not actually request permissions or schedule notifications**.

What needs to be done:
- `npx expo install expo-notifications`
- In `src/app/onboarding.tsx`, when step 27 (notifications) calls `handleNext`, trigger `Notifications.requestPermissionsAsync()`
- Schedule local notifications using `Notifications.scheduleNotificationAsync()` based on `data.notificationCount` and `data.notificationTimeStart` / `data.notificationTimeEnd`
- Store the scheduled notification IDs in AsyncStorage so they can be cancelled/rescheduled later
- The notification message should be a random affirmation from `src/data/affirmations.ts`

---

## 4. Replace the Explore tab

`src/app/explore.tsx` is **still the Expo boilerplate** — it shows links to Expo docs. This needs to be replaced with an actual app screen.

Suggested screens (pick one or build both as sub-tabs):

### Option A — Saved Affirmations
Show affirmations the user hearted in the main feed. Hearts are currently only in-memory state in `src/app/index.tsx` — they need to be persisted.

Steps:
- Create `src/context/saved-context.tsx` (or use AsyncStorage directly) to persist saved affirmation IDs
- Update `src/app/index.tsx` to read/write saved IDs from the persistent store
- Build `src/app/explore.tsx` as a list of saved affirmations using the same OT dark theme

### Option B — Category Browser
A grid of the 14 Islamic categories (Sabr, Tawakkul, etc.) with tapping a category filtering the feed.

---

## 5. Persist saved affirmations

Currently the ♡ heart in the feed only toggles in-memory React state (`useState<Set<string>>`). When the user closes and reopens the app, saves are lost.

Fix: wrap saves in AsyncStorage or (when Supabase is added) a remote store.

Quick local implementation:
```typescript
// On save toggle
const saved = JSON.parse(await AsyncStorage.getItem('saved_ids') ?? '[]');
// add/remove id, then
await AsyncStorage.setItem('saved_ids', JSON.stringify(updated));
```

---

## 6. Connect Supabase for affirmations content

The user wants to serve affirmations from Supabase instead of the static `src/data/affirmations.ts` array. No auth is needed — this is a public read.

Steps:
- `npx expo install @supabase/supabase-js`
- Create `src/lib/supabase.ts` with the Supabase client (URL + anon key from dashboard)
- Create a `affirmations` table in Supabase with columns: `id, text, reference, surah, category`
- Seed it with the 33 entries from `src/data/affirmations.ts`
- In `src/app/index.tsx`, replace the static import with a `useEffect` that fetches from Supabase
- Add loading state and fallback to the local static data if the fetch fails

---

## 7. Update app-tabs.tsx to match Islamic theme

`src/components/app-tabs.tsx` uses the system `Colors` (black/white) — but the whole app is the OT dark warm brown palette. The tab bar looks mismatched.

Fix:
- Replace `colors.background` with `OT.background`
- Replace `colors.backgroundElement` with `OT.surface`
- Update tab labels and icons to match the app's identity (e.g. "Today" + "Saved" instead of "Home" + "Explore")
- Consider using Unicode crescent ☽ or custom PNG icons instead of the current home/explore icons

---

## 8. Save onboarding answers to Supabase

The user mentioned saving onboarding answers to Supabase (no auth, anonymous). Once the Supabase client is set up (Step 6), add this to `src/app/onboarding.tsx` `handleNext` when the last step completes:

```typescript
// Generate an anonymous device ID and upsert onboarding data
const deviceId = await AsyncStorage.getItem('device_id') ?? uuid();
await supabase.from('onboarding_responses').upsert({ device_id: deviceId, ...data });
```

---

## 9. App Store submission checklist

Before submitting:
- [ ] Replace all placeholder text / icons from Expo boilerplate (especially in `src/app/explore.tsx`)
- [ ] Set real app name in `app.json` (currently `prayer-tracker`)
- [ ] Add app icon and splash screen assets in `assets/`
- [ ] RevenueCat subscription product approved in App Store Connect
- [ ] Test RevenueCat with a sandbox Apple ID
- [ ] Privacy policy URL (required for subscription apps)
- [ ] Add `NSUserNotificationUsageDescription` in `ios/Info.plist` if using push notifications

---

## Quick reference: how to reset onboarding during development

Temporarily add to `src/app/_layout.tsx` useEffect, before the AsyncStorage.getItem call:

```typescript
await AsyncStorage.removeItem('onboarding_complete');
```

Remove before shipping.
