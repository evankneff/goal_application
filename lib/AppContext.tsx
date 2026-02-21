'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, Task } from '@/types';
import { loadState, saveState, getDefaultState, saveDayToHistory } from './storage';
import { calculateMomentumChange, simulateNextDay, getSanctuaryState } from './momentum/calculations';

interface AppContextType {
  state: AppState;
  toggleTask: (taskId: string) => void;
  toggleRestDay: () => void;
  simulateDay: () => void;
  resetSimulation: () => void;
  incrementInteraction: () => void;
  markEmailSubmitted: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(getDefaultState());
  const [isInitialized, setIsInitialized] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    const loadedState = loadState();
    setState(loadedState);
    setIsInitialized(true);
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      saveState(state);
    }
  }, [state, isInitialized]);

  // Toggle task completion
  const toggleTask = (taskId: string) => {
    setState(prev => {
      const updatedTasks = prev.tasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      );

      // Recalculate momentum based on new task state
      const newMomentum = calculateMomentumChange(
        prev.momentum,
        updatedTasks,
        prev.isRestDay
      );

      const sanctuaryState = getSanctuaryState(newMomentum, prev.isRestDay);

      return {
        ...prev,
        tasks: updatedTasks,
        momentum: newMomentum,
        sanctuaryState,
        interactionCount: prev.interactionCount + 1,
      };
    });
  };

  // Toggle rest day mode
  const toggleRestDay = () => {
    setState(prev => {
      const newIsRestDay = !prev.isRestDay;
      const sanctuaryState = getSanctuaryState(prev.momentum, newIsRestDay);

      return {
        ...prev,
        isRestDay: newIsRestDay,
        sanctuaryState,
        interactionCount: prev.interactionCount + 1,
      };
    });
  };

  // Simulate next day
  const simulateDay = () => {
    setState(prev => {
      // Save current day to history
      const completedCount = prev.tasks.filter(t => t.completed).length;
      saveDayToHistory({
        day: prev.currentDay,
        date: new Date().toISOString(),
        tasksCompleted: completedCount,
        totalTasks: prev.tasks.length,
        momentum: prev.momentum,
        wasRestDay: prev.isRestDay,
      });

      // Calculate new momentum for next day
      const newMomentum = simulateNextDay(prev.momentum, prev.tasks, prev.isRestDay);

      // Reset tasks for new day
      const resetTasks = prev.tasks.map(task => ({ ...task, completed: false }));

      // Exit rest day when simulating
      const sanctuaryState = getSanctuaryState(newMomentum, false);

      return {
        ...prev,
        tasks: resetTasks,
        momentum: newMomentum,
        sanctuaryState,
        isRestDay: false,
        currentDay: prev.currentDay + 1,
        lastVisit: new Date().toISOString(),
        interactionCount: prev.interactionCount + 1,
      };
    });
  };

  // Reset simulation to initial state
  const resetSimulation = () => {
    const defaultState = getDefaultState();
    setState({
      ...defaultState,
      emailSubmitted: state.emailSubmitted, // Preserve email submission status
      sessionStartTime: Date.now(),
    });
  };

  // Increment interaction count
  const incrementInteraction = () => {
    setState(prev => ({
      ...prev,
      interactionCount: prev.interactionCount + 1,
    }));
  };

  // Mark email as submitted
  const markEmailSubmitted = () => {
    setState(prev => ({
      ...prev,
      emailSubmitted: true,
    }));
  };

  const value: AppContextType = {
    state,
    toggleTask,
    toggleRestDay,
    simulateDay,
    resetSimulation,
    incrementInteraction,
    markEmailSubmitted,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
