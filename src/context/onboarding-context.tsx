import React, { createContext, useContext, useState } from 'react';

import type { OnboardingData } from '@/types/onboarding';

const DEFAULT_DATA: OnboardingData = {
  name: '',
  gender: null,
  source: null,
  goals_improve: [],
  familiarity: null,
  habit_helpers: [],
  brain_science: null,
  things_to_change: [],
  avoiding: [],
  hard_to_let_go: [],
  self_care_barriers: [],
  mental_health: [],
  goals_with_app: [],
  cause_of_feelings: [],
  life_vision: null,
  manifestation: null,
  practice_method: [],
  categories: [],
  streakGoal: null,
  notificationCount: 5,
  notificationTimeStart: '09:00',
  notificationTimeEnd: '21:00',
  alarm: null,
  professional_situation: null,
  relationship_status: null,
};

type OnboardingContextValue = {
  data: OnboardingData;
  setField: <K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) => void;
  resetData: () => void;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<OnboardingData>(DEFAULT_DATA);

  function setField<K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) {
    setData(prev => ({ ...prev, [key]: value }));
  }

  function resetData() {
    setData(DEFAULT_DATA);
  }

  return (
    <OnboardingContext.Provider value={{ data, setField, resetData }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboardingContext(): OnboardingContextValue {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboardingContext must be used within OnboardingProvider');
  return ctx;
}
