'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/contexts/app-context';
import type { UserRole } from '@/lib/types';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const { currentUser } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push('/');
      return;
    }

    if (requiredRole && currentUser.role !== requiredRole) {
      router.push(currentUser.role === 'trainer' ? '/trainer/dashboard' : '/student/dashboard');
    }
  }, [currentUser, requiredRole, router]);

  if (!currentUser || (requiredRole && currentUser.role !== requiredRole)) {
    return null;
  }

  return <>{children}</>;
}
