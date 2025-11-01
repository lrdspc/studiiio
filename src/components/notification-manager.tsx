'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export function NotificationManager() {
  const { toast } = useToast();

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        const lastWorkout = localStorage.getItem('lastWorkoutDate');
        const today = new Date().toDateString();
        
        if (lastWorkout !== today) {
          toast({
            title: 'Hora de treinar! 💪',
            description: 'Não esqueça de completar seu treino hoje.',
          });
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [toast]);

  return null;
}
