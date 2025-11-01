'use client';

import { useApp } from '@/contexts/app-context';
import { WifiOff } from 'lucide-react';

export function OfflineIndicator() {
  const { isOnline } = useApp();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-destructive text-destructive-foreground px-4 py-2 rounded-full shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom">
      <WifiOff className="h-4 w-4" />
      <span className="text-sm font-medium">Modo Offline</span>
    </div>
  );
}
