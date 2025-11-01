'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, Workout, WorkoutHistory } from '@/lib/types';
import { mockWorkouts } from '@/lib/mock-data';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  workouts: Workout[];
  updateWorkout: (workout: Workout) => void;
  workoutHistory: WorkoutHistory[];
  addWorkoutHistory: (history: WorkoutHistory) => void;
  isOnline: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>(mockWorkouts);
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutHistory[]>([]);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('currentUser');
    if (stored) setCurrentUser(JSON.parse(stored));

    const storedWorkouts = localStorage.getItem('workouts');
    if (storedWorkouts) setWorkouts(JSON.parse(storedWorkouts));

    const storedHistory = localStorage.getItem('workoutHistory');
    if (storedHistory) setWorkoutHistory(JSON.parse(storedHistory));
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem('workoutHistory', JSON.stringify(workoutHistory));
  }, [workoutHistory]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOffline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const updateWorkout = (workout: Workout) => {
    setWorkouts(prev => prev.map(w => w.id === workout.id ? workout : w));
  };

  const addWorkoutHistory = (history: WorkoutHistory) => {
    setWorkoutHistory(prev => [history, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      workouts,
      updateWorkout,
      workoutHistory,
      addWorkoutHistory,
      isOnline
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
