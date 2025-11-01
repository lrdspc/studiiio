import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Student } from '@/lib/types';
import { mockWorkouts } from '@/lib/mock-data';
import { LineChart, Edit, Mail } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

interface StudentCardProps {
  student: Student;
}

export function StudentCard({ student }: StudentCardProps) {
  const workout = mockWorkouts.find(w => w.id === student.currentWorkoutId);
  const initials = student.name.split(' ').map(n => n[0]).join('');

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-12 w-12">
          {student.avatarUrl && <AvatarImage src={student.avatarUrl} alt={student.name} />}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline">{student.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{student.email}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <h4 className="font-semibold mb-2">Treino Atual</h4>
        {workout ? (
          <div className='space-y-2'>
            <p>{workout.name}</p>
            <Badge variant="secondary">Atribuído em {new Date(workout.assignedDate).toLocaleDateString('pt-BR')}</Badge>
          </div>
        ) : (
          <p className="text-muted-foreground">Nenhuma ficha de treino atribuída.</p>
        )}
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        <Button variant="outline" asChild>
          <Link href={`/trainer/analytics?studentId=${student.id}`}>
            <LineChart className="mr-2 h-4 w-4" /> Progresso
          </Link>
        </Button>
        <Button asChild>
          <Link href={`/trainer/workouts?studentId=${student.id}`}>
            <Edit className="mr-2 h-4 w-4" /> Editar Ficha
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
