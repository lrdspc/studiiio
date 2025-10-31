'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  ClipboardList,
  LineChart,
  History,
  User,
  Bot
} from 'lucide-react';
import type { UserRole } from '@/lib/types';

const trainerNavItems = [
  { href: '/trainer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/trainer/students', label: 'Alunos', icon: Users },
  { href: '/trainer/workouts', label: 'Fichas', icon: ClipboardList },
  { href: '/trainer/exercises', label: 'Exercícios', icon: Dumbbell },
  { href: '/trainer/analytics', label: 'Análises', icon: LineChart },
];

const studentNavItems = [
  { href: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/student/workout/current', label: 'Treino', icon: Dumbbell },
  { href: '/student/history', label: 'Histórico', icon: History },
  { href: '/student/progress', label: 'Progresso', icon: LineChart },
  { href: '/student/profile', label: 'Perfil', icon: User },
];

interface SidebarNavProps {
  role: UserRole;
}

export function SidebarNav({ role }: SidebarNavProps) {
  const pathname = usePathname();
  const navItems = role === 'trainer' ? trainerNavItems : studentNavItems;

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={pathname.startsWith(item.href)}
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
