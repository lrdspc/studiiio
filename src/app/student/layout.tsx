import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { mockUsers } from '@/lib/mock-data';
import type { Student } from '@/lib/types';
import Link from 'next/link';
import { Dumbbell, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const student = mockUsers.find(u => u.id === 'student-1') as Student;

  if (!student) {
    return <div>Student not found.</div>;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/student/dashboard" className="flex items-center gap-2 text-lg font-headline font-semibold text-sidebar-foreground">
            <Dumbbell className="h-6 w-6 text-secondary" />
            <span className="group-data-[collapsible=icon]:hidden">Fitness Primeiro</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav role="student" />
        </SidebarContent>
        <SidebarFooter>
           <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
             <Settings className="h-4 w-4"/>
             <span className="group-data-[collapsible=icon]:hidden">Configurações</span>
           </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header user={student} title="Área do Aluno" />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
