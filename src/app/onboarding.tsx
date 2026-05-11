import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useCallback, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';

import { InfoStep } from '@/components/onboarding/info-step';
import { MultiSelectStep } from '@/components/onboarding/multi-select-step';
import { NameStep } from '@/components/onboarding/name-step';
import { NotificationStep } from '@/components/onboarding/notification-step';
import { OnboardingHeader } from '@/components/onboarding/onboarding-header';
import { PaywallStep } from '@/components/onboarding/paywall-step';
import { SingleSelectStep } from '@/components/onboarding/single-select-step';
import { StreakStep } from '@/components/onboarding/streak-step';
import { TagsStep } from '@/components/onboarding/tags-step';
import { WelcomeStep } from '@/components/onboarding/welcome-step';
import { OT } from '@/constants/onboarding-theme';
import { useOnboardingContext } from '@/context/onboarding-context';
import type { StepConfig } from '@/types/onboarding';

const STEPS: StepConfig[] = [
  // 0
  { type: 'welcome' },
  // 1
  { type: 'name', field: 'name', skippable: true },
  // 2
  {
    type: 'single-select',
    title: 'Which best describes you?',
    subtitle: 'Some affirmations will use your pronouns',
    field: 'gender',
    skippable: true,
    options: [
      { id: 'male', label: 'Male' },
      { id: 'female', label: 'Female' },
      { id: 'other', label: 'Other' },
      { id: 'prefer_not', label: 'Prefer not to say' },
    ],
  },
  // 3
  {
    type: 'single-select',
    title: 'How did you hear about us?',
    subtitle: 'Select an option to continue',
    field: 'source',
    options: [
      { id: 'instagram', label: 'Instagram' },
      { id: 'tiktok', label: 'TikTok' },
      { id: 'appstore', label: 'App Store' },
      { id: 'friend', label: 'Friend / Family' },
      { id: 'google', label: 'Google / Web search' },
      { id: 'other', label: 'Other' },
    ],
  },
  // 4
  {
    type: 'multi-select',
    title: 'What would you like to improve?',
    subtitle: 'Select at least one',
    field: 'goals_improve',
    skippable: true,
    options: [
      { id: 'iman', label: 'Strengthen my Iman', emoji: '🌙' },
      { id: 'personal', label: 'Personal development', emoji: '🌱' },
      { id: 'sabr', label: 'Patience (Sabr)', emoji: '🤲' },
      { id: 'shukr', label: 'Gratitude (Shukr)', emoji: '✨' },
      { id: 'mental', label: 'Mental health', emoji: '💆' },
      { id: 'quran', label: 'Connection to Quran', emoji: '📖' },
      { id: 'self_love', label: 'Self-love', emoji: '💛' },
      { id: 'happiness', label: 'Happiness', emoji: '😊' },
    ],
  },
  // 5
  {
    type: 'info',
    text: 'Islamic affirmations are short positive phrases you repeat to yourself',
  },
  // 6
  {
    type: 'info',
    text: 'By repeating them daily, you strengthen your connection with Allah ﷻ',
    subtext: 'Science confirms that positive repetition transforms the mind and heart',
  },
  // 7
  {
    type: 'single-select',
    title: 'Are you familiar with affirmations, ?',
    subtitle: 'Tell us if you have practiced affirmations before',
    field: 'familiarity',
    skippable: true,
    options: [
      { id: 'new', label: 'They are new to me' },
      { id: 'sometimes', label: 'I have used them sometimes' },
      { id: 'regularly', label: 'I use them regularly' },
    ],
  },
  // 8
  {
    type: 'multi-select',
    title: 'What would help you build a daily habit?',
    subtitle: 'You can select more than one',
    field: 'habit_helpers',
    skippable: true,
    options: [
      { id: 'reminders', label: 'Receiving regular reminders' },
      { id: 'progress', label: 'Tracking my progress' },
      { id: 'widget', label: 'Home screen widget' },
      { id: 'guided', label: 'Guided practice' },
      { id: 'unsure', label: 'I\'m not sure yet' },
    ],
  },
  // 9
  {
    type: 'single-select',
    title: 'Did you know positive repetition can reshape your brain?',
    subtitle: 'Choose a response to continue',
    field: 'brain_science',
    skippable: true,
    options: [
      { id: 'yes', label: 'Yes, I believe it' },
      { id: 'heard', label: 'I\'ve heard about it' },
      { id: 'new', label: 'I didn\'t know, tell me more' },
      { id: 'skeptical', label: 'I\'m skeptical but open' },
    ],
  },
  // 10
  {
    type: 'multi-select',
    title: 'What would you like to change through affirmations?',
    subtitle: 'Select at least one',
    field: 'things_to_change',
    skippable: true,
    options: [
      { id: 'self_talk', label: 'How I talk to myself' },
      { id: 'stress', label: 'Managing stress and setbacks' },
      { id: 'presence', label: 'How I show up daily' },
      { id: 'focus', label: 'Focusing on my goals' },
      { id: 'outlook', label: 'How I view life' },
      { id: 'unsure', label: 'I\'m not sure yet' },
    ],
  },
  // 11
  {
    type: 'multi-select',
    title: 'What are you avoiding facing?',
    subtitle: 'Select at least one',
    field: 'avoiding',
    skippable: true,
    options: [
      { id: 'past', label: 'Healing from my past' },
      { id: 'goals', label: 'Setting goals for the future' },
      { id: 'relationships', label: 'Transforming my relationships' },
      { id: 'career', label: 'Advancing my career' },
      { id: 'finances', label: 'Improving my finances' },
      { id: 'other', label: 'Other' },
    ],
  },
  // 12
  {
    type: 'multi-select',
    title: 'What is hard to let go of?',
    subtitle: 'Select at least one',
    field: 'hard_to_let_go',
    skippable: true,
    options: [
      { id: 'memories', label: 'Painful memories' },
      { id: 'hopes', label: 'Misplaced hopes' },
      { id: 'resentment', label: 'Blame and resentment' },
      { id: 'failed_plans', label: 'Plans that failed' },
      { id: 'relationships', label: 'Broken relationships' },
      { id: 'other', label: 'Other' },
    ],
  },
  // 13
  {
    type: 'info',
    text: 'You\'ll see results in as little as 21 days practicing just a few minutes a day',
  },
  // 14
  {
    type: 'multi-select',
    title: 'What prevents you from taking care of yourself?',
    subtitle: 'You can select more than one',
    field: 'self_care_barriers',
    skippable: true,
    options: [
      { id: 'forget', label: 'I run out of steam or forget' },
      { id: 'daily', label: 'Nothing, I do it every day' },
      { id: 'start', label: 'I don\'t know where to start' },
      { id: 'method', label: 'I haven\'t found the right method' },
      { id: 'overwhelmed', label: 'I feel overwhelmed' },
      { id: 'effects', label: 'I don\'t see immediate effects' },
    ],
  },
  // 15
  {
    type: 'multi-select',
    title: 'How are you currently improving your mental health?',
    subtitle: 'You can select more than one',
    field: 'mental_health',
    skippable: true,
    options: [
      { id: 'meditation', label: 'Meditation' },
      { id: 'journaling', label: 'Journaling' },
      { id: 'support', label: 'Support from others' },
      { id: 'therapy', label: 'Therapy' },
      { id: 'nature', label: 'Time in nature' },
      { id: 'exercise', label: 'Exercise & nutrition' },
    ],
  },
  // 16
  {
    type: 'multi-select',
    title: 'What do you hope to accomplish?',
    subtitle: 'Select at least one',
    field: 'goals_with_app',
    skippable: true,
    options: [
      { id: 'personal', label: 'Personal development' },
      { id: 'mental', label: 'Improve my mental health' },
      { id: 'self_love', label: 'Learn to love myself' },
      { id: 'positive', label: 'Cultivate a positive mindset' },
      { id: 'confidence', label: 'Feel more confident' },
      { id: 'present', label: 'Be more present, enjoy life' },
    ],
  },
  // 17
  {
    type: 'multi-select',
    title: 'What causes you to feel this way?',
    subtitle: 'You can select more than one',
    field: 'cause_of_feelings',
    skippable: true,
    options: [
      { id: 'friends', label: 'Friends', emoji: '🤝' },
      { id: 'health', label: 'Health', emoji: '❤️' },
      { id: 'family', label: 'Family', emoji: '🏠' },
      { id: 'relationship', label: 'Relationship', emoji: '💕' },
      { id: 'work', label: 'Work', emoji: '💼' },
      { id: 'other', label: 'Other', emoji: '•••' },
    ],
  },
  // 18
  {
    type: 'info',
    text: 'Studies show that daily affirmations build self-confidence, resilience, and overall well-being',
  },
  // 19
  {
    type: 'info',
    text: '90% of practitioners report reduced stress and increased emotional resilience',
  },
  // 20
  {
    type: 'single-select',
    title: 'Do you have a clear vision of the life you want?',
    subtitle: 'Choose a response to continue',
    field: 'life_vision',
    skippable: true,
    options: [
      { id: 'yes', label: 'Yes, I have one' },
      { id: 'working', label: 'I\'m working on it' },
      { id: 'day_by_day', label: 'I take each day as it comes' },
      { id: 'not_really', label: 'Not really' },
    ],
  },
  // 21
  {
    type: 'single-select',
    title: 'Do you believe in the power of manifestation?',
    subtitle: 'Choose a response to continue',
    field: 'manifestation',
    skippable: true,
    options: [
      { id: 'yes', label: 'Yes, absolutely' },
      { id: 'curious', label: 'I\'m curious about it' },
      { id: 'not_my_thing', label: 'It\'s not my thing' },
    ],
  },
  // 22
  {
    type: 'multi-select',
    title: 'How would you like to practice affirmations?',
    subtitle: 'Select at least one',
    field: 'practice_method',
    skippable: true,
    options: [
      { id: 'journal', label: 'Writing in a journal' },
      { id: 'post_it', label: 'Writing on post-its' },
      { id: 'aloud', label: 'Saying them aloud' },
      { id: 'listening', label: 'Listening to them' },
      { id: 'reading', label: 'Reading on my phone' },
      { id: 'unsure', label: 'I\'m not sure' },
    ],
  },
  // 23
  {
    type: 'info',
    text: 'Based on your answers, we\'ve personalized your Islamic affirmations',
    subtext: 'The advantages of personalized affirmations: focus on your goals · change negative thoughts · improve your mental health',
  },
  // 24
  {
    type: 'tags',
    title: 'Choose your themes',
    subtitle: 'These will personalize your affirmation feed',
    field: 'categories',
    options: [
      { id: 'sabr', label: 'Sabr', emoji: '🤲' },
      { id: 'tawakkul', label: 'Tawakkul', emoji: '☁️' },
      { id: 'gratitude', label: 'Gratitude', emoji: '✨' },
      { id: 'niyyah', label: 'Niyyah', emoji: '💎' },
      { id: 'confidence', label: 'Confidence', emoji: '🌟' },
      { id: 'morning', label: 'Morning', emoji: '🌅' },
      { id: 'evening', label: 'Evening', emoji: '🌙' },
      { id: 'family', label: 'Family', emoji: '🏠' },
      { id: 'health', label: 'Health', emoji: '💚' },
      { id: 'success', label: 'Success', emoji: '🏆' },
      { id: 'inner_peace', label: 'Inner Peace', emoji: '🕊️' },
      { id: 'quran', label: 'Quran', emoji: '📖' },
      { id: 'dua', label: "Du'a", emoji: '🤲' },
      { id: 'forgiveness', label: 'Forgiveness', emoji: '💛' },
    ],
  },
  // 25
  { type: 'streak' },
  // 26
  {
    type: 'single-select',
    title: 'What is your starting goal?',
    subtitle: 'You can always change your goal later',
    field: 'streakGoal',
    skippable: true,
    options: [
      { id: '3', label: '3 consecutive days', emoji: '🌱' },
      { id: '7', label: '7 consecutive days', emoji: '🌿' },
      { id: '21', label: '21 consecutive days', emoji: '🌳' },
    ],
  },
  // 27
  { type: 'notifications' },
  // 28
  {
    type: 'single-select',
    title: 'Set a morning alarm for your practice',
    subtitle: 'Create a daily habit and transform your mindset',
    field: 'alarm',
    skippable: true,
    options: [
      { id: 'fajr', label: 'After Fajr (dawn prayer)', emoji: '🌄' },
      { id: '7am', label: '7:00 AM', emoji: '⏰' },
      { id: '8am', label: '8:00 AM', emoji: '⏰' },
      { id: '9am', label: '9:00 AM', emoji: '⏰' },
      { id: 'no_alarm', label: 'No alarm for me', emoji: '🔕' },
    ],
  },
  // 29
  {
    type: 'single-select',
    title: 'What is your professional situation?',
    subtitle: 'Choose the option that best describes it',
    field: 'professional_situation',
    skippable: true,
    options: [
      { id: 'student', label: 'Student' },
      { id: 'job_seeking', label: 'Looking for a job' },
      { id: 'employed', label: 'Employed' },
      { id: 'retired', label: 'Retired' },
      { id: 'homemaker', label: 'Stay-at-home parent' },
      { id: 'other', label: 'Other' },
    ],
  },
  // 30
  {
    type: 'single-select',
    title: 'What best describes your relationship status?',
    subtitle: 'Get affirmations tailored to your situation',
    field: 'relationship_status',
    skippable: true,
    options: [
      { id: 'going_through_breakup', label: 'Going through a separation' },
      { id: 'happy_relationship', label: 'In a happy relationship' },
      { id: 'happily_single', label: 'Happily single' },
      { id: 'single_open', label: 'Single and open to dating' },
      { id: 'complicated', label: 'It\'s complicated' },
      { id: 'not_interested', label: 'Not interested in this topic' },
    ],
  },
  // 31
  {
    type: 'info',
    text: 'Discover our collection of guided dhikr and du\'as',
    subtext: 'Coming soon — guided audio sessions with Islamic scholars',
  },
  // 32
  { type: 'paywall' },
];

type Props = {
  onComplete: () => void;
};

export default function OnboardingScreen({ onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const { data, setField } = useOnboardingContext();

  const step = STEPS[currentStep];
  const isSkippable = 'skippable' in step ? step.skippable : false;
  const progressPercent = Math.round((currentStep / (STEPS.length - 1)) * 100);
  const showBack = currentStep > 0 && step.type !== 'welcome';

  const handleNext = useCallback(async () => {
    if (currentStep >= STEPS.length - 1) {
      await AsyncStorage.setItem('onboarding_complete', 'true');
      onComplete();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, onComplete]);

  const handleSkip = useCallback(() => {
    handleNext();
  }, [handleNext]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  }, [currentStep]);

  function handleSingleSelect(field: keyof typeof data, value: string) {
    setField(field as keyof typeof data, value as never);
    setTimeout(handleNext, 300);
  }

  function handleMultiToggle(field: keyof typeof data, id: string) {
    const current = (data[field] as string[]) ?? [];
    const updated = current.includes(id) ? current.filter(v => v !== id) : [...current, id];
    setField(field as keyof typeof data, updated as never);
  }

  function renderStep() {
    switch (step.type) {
      case 'welcome':
        return <WelcomeStep onContinue={handleNext} />;

      case 'name':
        return (
          <NameStep
            value={data.name}
            onChange={v => setField('name', v)}
            onContinue={handleNext}
          />
        );

      case 'info':
        return <InfoStep text={step.text} subtext={step.subtext} onContinue={handleNext} />;

      case 'single-select':
        return (
          <SingleSelectStep
            title={step.title}
            subtitle={step.subtitle}
            options={step.options}
            selectedValue={(data[step.field] as string | null) ?? null}
            onSelect={id => handleSingleSelect(step.field, id)}
          />
        );

      case 'multi-select':
        return (
          <MultiSelectStep
            title={step.title}
            subtitle={step.subtitle}
            options={step.options}
            selectedValues={(data[step.field] as string[]) ?? []}
            onToggle={id => handleMultiToggle(step.field, id)}
            onContinue={handleNext}
          />
        );

      case 'tags':
        return (
          <TagsStep
            title={step.title}
            subtitle={step.subtitle}
            options={step.options}
            selectedValues={(data[step.field] as string[]) ?? []}
            onToggle={id => handleMultiToggle(step.field, id)}
            onContinue={handleNext}
          />
        );

      case 'streak':
        return <StreakStep onContinue={handleNext} />;

      case 'notifications':
        return (
          <NotificationStep
            count={data.notificationCount}
            timeStart={data.notificationTimeStart}
            timeEnd={data.notificationTimeEnd}
            onCountChange={n => setField('notificationCount', n)}
            onTimeStartChange={t => setField('notificationTimeStart', t)}
            onTimeEndChange={t => setField('notificationTimeEnd', t)}
            onContinue={handleNext}
          />
        );

      case 'paywall':
        return <PaywallStep onStartTrial={handleNext} onSkip={handleNext} />;

      default:
        return null;
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={OT.background} />

      {step.type !== 'welcome' && (
        <OnboardingHeader
          progressPercent={progressPercent}
          showBack={showBack}
          onBack={handleBack}
          onSkip={isSkippable ? handleSkip : undefined}
        />
      )}

      <Animated.View
        key={currentStep}
        entering={FadeInRight.duration(250)}
        exiting={FadeOutLeft.duration(200)}
        style={styles.stepContainer}>
        {renderStep()}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: OT.background,
  },
  stepContainer: {
    flex: 1,
  },
});
