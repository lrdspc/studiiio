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
import { OfflineIndicator } from '@/components/offline-indicator';
import { mockUsers } from '@/lib/mock-data';
import type { Trainer } from '@/lib/types';
import Link from 'next/link';
import { Dumbbell, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const trainer = mockUsers.find(u => u.role === 'trainer') as Trainer;

  if (!trainer) {
    // In a real app, you would redirect to a login page or show an error
    return <div>Trainer not found</div>;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/trainer/dashboard" className="flex items-center gap-2 text-lg font-headline font-semibold text-sidebar-foreground">
            <Dumbbell className="h-6 w-6 text-secondary" />
            <span className="group-data-[collapsible=icon]:hidden">Fitness Primeiro</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav role="trainer" />
        </SidebarContent>
        <SidebarFooter>
           <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
             <Settings className="h-4 w-4"/>
             <span className="group-data-[collapsible=icon]:hidden">Configurações</span>
           </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header user={trainer} title="Painel do Personal" />
        <main className="flex-1 p-4 md:p-6">{children}</main>
        <OfflineIndicator />
      </SidebarInset>
    </SidebarProvider>
  );
}
