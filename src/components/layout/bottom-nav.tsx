'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Dumbbell,
  BarChart,
  User,
  PlusCircle
} from 'lucide-react';
import type { UserRole } from '@/lib/types';
import { cn } from '@/lib/utils';

const studentNavItems = [
  { href: '/student/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/student/progress', label: 'Progresso', icon: BarChart },
  { href: '/student/workout/current', label: 'Treinar', icon: PlusCircle, isCentral: true },
  { href: '/student/history', label: 'Histórico', icon: Dumbbell },
  { href: '/student/profile', label: 'Perfil', icon: User },
];


interface BottomNavProps {
  role: UserRole;
}

export function BottomNav({ role }: BottomNavProps) {
  const pathname = usePathname();
  // For now, we only have student bottom nav.
  const navItems = role === 'student' ? studentNavItems : [];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t border-border/60 md:hidden">
      <div className="flex justify-around items-center h-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} passHref>
              <div
                className={cn(
                  "flex flex-col items-center justify-center gap-1 transition-colors w-16",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.isCentral ? (
                    <div className="bg-primary text-primary-foreground rounded-full p-4 -translate-y-6 shadow-lg shadow-primary/50">
                        <item.icon className="h-8 w-8" />
                    </div>
                ) : (
                    <>
                        <item.icon className="h-6 w-6" />
                        <span className="text-xs">{item.label}</span>
                    </>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
