import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockUsers, mockWorkouts } from '@/lib/mock-data';
import type { Student } from '@/lib/types';
import { Users, ClipboardList, Activity, Plus } from 'lucide-react';
import { StudentCard } from './_components/student-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ProgressCharts } from './_components/progress-charts';

export default function TrainerDashboard() {
  const students = mockUsers.filter(u => u.role === 'student') as Student[];
  const activeWorkouts = mockWorkouts.length;
  // A simple mock for recent activity
  const recentActivity = students.length; 

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
            <p className="text-xs text-muted-foreground">+2 neste mês</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fichas Ativas</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeWorkouts}</div>
            <p className="text-xs text-muted-foreground">{mockWorkouts.length} fichas criadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engajamento</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentActivity}</div>
            <p className="text-xs text-muted-foreground">Alunos ativos esta semana</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Engajamento dos Alunos (Últimos 7 dias)</CardTitle>
        </CardHeader>
        <CardContent>
            <ProgressCharts />
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-headline font-semibold">Alunos</h2>
        <Button asChild>
          <Link href="/trainer/students">
            <Plus className="mr-2 h-4 w-4" /> Adicionar Aluno
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {students.map(student => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}
