import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Platform, useColorScheme } from 'react-native';
import Purchases from 'react-native-purchases';

// RevenueCat API keys — replace with your actual keys from the RevenueCat dashboard
const REVENUECAT_API_KEY = Platform.select({
  ios: 'appl_REPLACE_WITH_YOUR_IOS_KEY',
  android: 'goog_REPLACE_WITH_YOUR_ANDROID_KEY',
}) ?? '';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { OnboardingProvider } from '@/context/onboarding-context';
import OnboardingScreen from './onboarding';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [isReady, setIsReady] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Initialize RevenueCat
    if (REVENUECAT_API_KEY) {
      Purchases.configure({ apiKey: REVENUECAT_API_KEY });
    }

    AsyncStorage.getItem('onboarding_complete').then(value => {
      setShowOnboarding(value !== 'true');
      setIsReady(true);
    });
  }, []);

  return (
    <OnboardingProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        {/* Splash overlay always mounts to cover the AsyncStorage read latency */}
        <AnimatedSplashOverlay />

        {isReady ? (
          showOnboarding ? (
            <OnboardingScreen onComplete={() => setShowOnboarding(false)} />
          ) : (
            <AppTabs />
          )
        ) : null}
      </ThemeProvider>
    </OnboardingProvider>
  );
}
