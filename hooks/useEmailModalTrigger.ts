import { useState, useEffect } from 'react';
import { AppState } from '@/types';

interface UseEmailModalTriggerOptions {
  state: AppState;
  timeThresholdSeconds?: number; // Default: 120 (2 minutes)
  interactionThreshold?: number; // Default: 8 interactions
}

export function useEmailModalTrigger({
  state,
  timeThresholdSeconds = 120,
  interactionThreshold = 8,
}: UseEmailModalTriggerOptions) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // Don't show if already submitted
    if (state.emailSubmitted) return;

    const checkTriggers = () => {
      const sessionDuration = (Date.now() - state.sessionStartTime) / 1000;

      const timeCondition = sessionDuration >= timeThresholdSeconds;
      const interactionCondition = state.interactionCount >= interactionThreshold;

      if (timeCondition || interactionCondition) {
        setShouldShow(true);
      }
    };

    // Check immediately
    checkTriggers();

    // Check periodically
    const interval = setInterval(checkTriggers, 5000);

    return () => clearInterval(interval);
  }, [
    state.emailSubmitted,
    state.sessionStartTime,
    state.interactionCount,
    timeThresholdSeconds,
    interactionThreshold,
  ]);

  return shouldShow;
}
