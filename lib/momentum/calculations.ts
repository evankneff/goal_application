import { Task, SanctuaryState } from '@/types';

/**
 * Calculate momentum based on task completion
 * Momentum increases when all tasks are completed
 * Momentum decreases by ~15% per missed day
 * 3-4 days of inactivity required to fully deplete
 */
export function calculateMomentumChange(
  currentMomentum: number,
  tasks: Task[],
  isRestDay: boolean
): number {
  // Rest day freezes momentum - no change
  if (isRestDay) {
    return currentMomentum;
  }

  const completedCount = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;

  if (totalTasks === 0) return currentMomentum;

  const completionRate = completedCount / totalTasks;

  // All tasks completed: increase momentum
  if (completionRate === 1) {
    const increase = 20; // +20% for completing all tasks
    return Math.min(100, currentMomentum + increase);
  }

  // Some tasks completed: smaller increase
  if (completionRate >= 0.5) {
    const increase = 10; // +10% for completing at least half
    return Math.min(100, currentMomentum + increase);
  }

  // No tasks completed: momentum decay
  const decay = 15; // -15% per missed day
  return Math.max(0, currentMomentum - decay);
}

/**
 * Calculate momentum for next day simulation
 * Called when "Simulate Next Day" is clicked
 */
export function simulateNextDay(
  currentMomentum: number,
  tasks: Task[],
  isRestDay: boolean
): number {
  const newMomentum = calculateMomentumChange(currentMomentum, tasks, isRestDay);

  // Apply decay if no tasks were completed and not a rest day
  const completedCount = tasks.filter(t => t.completed).length;
  if (completedCount === 0 && !isRestDay) {
    return Math.max(0, newMomentum - 15);
  }

  return newMomentum;
}

/**
 * Determine sanctuary visual state based on momentum percentage
 */
export function getSanctuaryState(
  momentum: number,
  isRestDay: boolean
): SanctuaryState {
  if (isRestDay) {
    return 'rest';
  }

  if (momentum >= 60) {
    return 'active';
  }

  return 'sleepy';
}

/**
 * Calculate rolling 7-day average momentum
 * For MVP, this is simplified - future versions can track actual 7-day history
 */
export function calculate7DayAverage(
  dailyMomentum: number[]
): number {
  if (dailyMomentum.length === 0) return 50; // Default starting value

  const sum = dailyMomentum.reduce((acc, val) => acc + val, 0);
  return Math.round(sum / dailyMomentum.length);
}

/**
 * Get greeting message based on sanctuary state
 */
export function getGreeting(state: SanctuaryState): string {
  switch (state) {
    case 'active':
      return "You're doing great!";
    case 'sleepy':
      return "Take it easy today";
    case 'rest':
      return "Rest is productive too";
    default:
      return "Welcome back";
  }
}

/**
 * Get supportive rest day message
 */
export function getRestDayMessage(): string {
  const messages = [
    "Rest is productive too. Your momentum is safe.",
    "Taking time to recharge keeps you going longer.",
    "Your progress is protected while you rest.",
    "Every great journey needs rest stops.",
  ];

  return messages[Math.floor(Math.random() * messages.length)];
}
