// Core application types for Flux MVP

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export type SanctuaryState = 'active' | 'sleepy' | 'rest';

export interface AppState {
  tasks: Task[];
  momentum: number; // 0-100 percentage
  sanctuaryState: SanctuaryState;
  isRestDay: boolean;
  currentDay: number;
  lastVisit: string | null;
  emailSubmitted: boolean;
  interactionCount: number;
  sessionStartTime: number;
}

export interface DayHistory {
  day: number;
  date: string;
  tasksCompleted: number;
  totalTasks: number;
  momentum: number;
  wasRestDay: boolean;
}

export interface GentleNudgeResponse {
  message: string;
  timestamp: string;
}
