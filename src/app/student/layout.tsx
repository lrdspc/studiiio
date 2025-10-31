import { Header } from '@/components/layout/header';
import { mockUsers } from '@/lib/mock-data';
import type { Student } from '@/lib/types';
import { BottomNav } from '@/components/layout/bottom-nav';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const student = mockUsers.find(u => u.id === 'student-1') as Student;

  if (!student) {
    return <div>Student not found.</div>;
  }

  // The original layout used a Sidebar, which we are replacing with a mobile-first bottom nav.
  // The Header can be kept for consistency or removed for a more immersive app-like feel.
  // For now, let's remove the <SidebarProvider> and related components.

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* The Header is now optional. Let's comment it out to favor the bottom nav. */}
      {/* <Header user={student} title="Área do Aluno" /> */}
      <main className="flex-1 p-4 md:p-6 mb-16">
          {children}
      </main>
      <BottomNav role="student" />
    </div>
  );
}
