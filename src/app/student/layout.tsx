import { Header } from '@/components/layout/header';
import { mockUsers } from '@/lib/mock-data';
import type { Student } from '@/lib/types';
import { BottomNav } from '@/components/layout/bottom-nav';
import { OfflineIndicator } from '@/components/offline-indicator';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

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
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex h-16 items-center justify-between gap-4 bg-background px-4 md:px-6 sticky top-0 z-30">
        <Link href="/student/profile" className="flex items-center gap-3">
          {student.avatarUrl && 
            <Image src={student.avatarUrl} alt={student.name} width={40} height={40} className="rounded-full border-2 border-primary" />
          }
          <div>
            <h1 className="text-lg font-bold">HI {student.name.split(' ')[0].toUpperCase()}</h1>
            <p className="text-xs text-muted-foreground">Fitness Freak</p>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 mb-16">
          {children}
      </main>
      <BottomNav role="student" />
      <OfflineIndicator />
    </div>
  );
}
