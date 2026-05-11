export type Option = {
  id: string;
  label: string;
  emoji?: string;
};

export type OnboardingData = {
  name: string;
  gender: string | null;
  source: string | null;
  goals_improve: string[];
  familiarity: string | null;
  habit_helpers: string[];
  brain_science: string | null;
  things_to_change: string[];
  avoiding: string[];
  hard_to_let_go: string[];
  self_care_barriers: string[];
  mental_health: string[];
  goals_with_app: string[];
  cause_of_feelings: string[];
  life_vision: string | null;
  manifestation: string | null;
  practice_method: string[];
  categories: string[];
  streakGoal: string | null;
  notificationCount: number;
  notificationTimeStart: string;
  notificationTimeEnd: string;
  alarm: string | null;
  professional_situation: string | null;
  relationship_status: string | null;
};

export type StepConfig =
  | { type: 'welcome' }
  | { type: 'name'; field: 'name'; skippable: boolean }
  | { type: 'info'; text: string; subtext?: string }
  | {
      type: 'single-select';
      title: string;
      subtitle?: string;
      options: Option[];
      field: keyof OnboardingData;
      skippable?: boolean;
    }
  | {
      type: 'multi-select';
      title: string;
      subtitle?: string;
      options: Option[];
      field: keyof OnboardingData;
      skippable?: boolean;
    }
  | {
      type: 'tags';
      title: string;
      subtitle?: string;
      options: Option[];
      field: keyof OnboardingData;
    }
  | { type: 'streak' }
  | { type: 'notifications' }
  | { type: 'paywall' };
