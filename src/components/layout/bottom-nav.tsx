'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Dumbbell,
  BarChart,
  User,
  PlusCircle,
  Home,
  ClipboardList
} from 'lucide-react';
import type { UserRole } from '@/lib/types';
import { cn } from '@/lib/utils';

const studentNavItems = [
  { href: '/student/dashboard', label: 'Home', icon: Home },
  { href: '/student/progress', label: 'Progresso', icon: BarChart },
  { href: '/student/plan', label: 'Plano', icon: ClipboardList },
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
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card/80 backdrop-blur-sm border-t border-border/60 md:hidden z-50">
      <div className="flex justify-around items-center h-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} passHref>
              <div
                className={cn(
                  "flex flex-col items-center justify-center gap-1 transition-colors w-16",
                   // The active state should compare with the start of the path
                  pathname.startsWith(item.href) && item.href !== '/student/workout/current' ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.isCentral ? (
                    <div className="bg-primary text-primary-foreground rounded-full p-4 -translate-y-6 shadow-lg shadow-primary/50">
                        <item.icon className="h-8 w-8" />
                    </div>
                ) : (
                    <>
                        <item.icon className="h-6 w-6" />
                    </>
                )}
              </div>
            </Link>
          );
        })}
         <Link href={'/student/workout/current'} passHref>
              <div
                className={cn(
                  "flex flex-col items-center justify-center gap-1 transition-colors w-16 text-muted-foreground"
                )}
              >
                <div className="bg-primary text-primary-foreground rounded-full p-4 -translate-y-6 shadow-lg shadow-primary/50">
                    <Dumbbell className="h-8 w-8" />
                </div>
              </div>
            </Link>
      </div>
    </div>
  );
}
