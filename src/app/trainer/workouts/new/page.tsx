'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockExercises, mockUsers } from '@/lib/mock-data';
import { Plus, Trash2, Save } from 'lucide-react';
import type { Student, WorkoutExercise } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useApp } from '@/contexts/app-context';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const workoutSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  studentId: z.string().min(1, 'Selecione um aluno'),
  exercises: z.array(z.any()).min(1, 'Adicione pelo menos um exercício'),
});

export default function NewWorkoutPage() {
  const router = useRouter();
  const { workouts, updateWorkout } = useApp();
  const { toast } = useToast();
  const students = mockUsers.filter(u => u.role === 'student') as Student[];
  
  const [workoutName, setWorkoutName] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [exercises, setExercises] = useState<WorkoutExercise[]>([]);

  const addExercise = () => {
    setExercises([...exercises, {
      exerciseId: mockExercises[0].id,
      sets: [{ reps: '10', weight: 0, completed: false }],
      restTime: 60,
    }]);
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const updateExercise = (index: number, field: keyof WorkoutExercise, value: any) => {
    const updated = [...exercises];
    updated[index] = { ...updated[index], [field]: value };
    setExercises(updated);
  };

  const addSet = (exerciseIndex: number) => {
    const updated = [...exercises];
    updated[exerciseIndex].sets.push({ reps: '10', weight: 0, completed: false });
    setExercises(updated);
  };

  const handleSave = () => {
    try {
      workoutSchema.parse({
        name: workoutName,
        studentId: selectedStudent,
        exercises,
      });

      const newWorkout = {
        id: `workout-${Date.now()}`,
        name: workoutName,
        studentId: selectedStudent,
        assignedDate: new Date().toISOString().split('T')[0],
        exercises,
      };

      toast({
        title: 'Ficha criada!',
        description: 'A ficha foi criada com sucesso.',
      });

      router.push('/trainer/workouts');
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: 'Erro de validação',
          description: error.errors[0].message,
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">Criar Nova Ficha</h1>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Salvar Ficha
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informações Básicas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome da Ficha</Label>
            <Input
              id="name"
              placeholder="Ex: Treino A - Peito e Tríceps"
              value={workoutName}
              onChange={(e) => setWorkoutName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="student">Aluno</Label>
            <Select value={selectedStudent} onValueChange={setSelectedStudent}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione um aluno" />
              </SelectTrigger>
              <SelectContent>
                {students.map(student => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Exercícios</CardTitle>
            <Button onClick={addExercise} size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Exercício
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {exercises.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhum exercício adicionado. Clique em "Adicionar Exercício" para começar.
            </p>
          ) : (
            exercises.map((exercise, idx) => (
              <Card key={idx}>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Exercício</Label>
                          <Select
                            value={exercise.exerciseId}
                            onValueChange={(value) => updateExercise(idx, 'exerciseId', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {mockExercises.map(ex => (
                                <SelectItem key={ex.id} value={ex.id}>
                                  {ex.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Descanso (segundos)</Label>
                          <Input
                            type="number"
                            value={exercise.restTime}
                            onChange={(e) => updateExercise(idx, 'restTime', parseInt(e.target.value))}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label>Séries</Label>
                          <Button size="sm" variant="outline" onClick={() => addSet(idx)}>
                            <Plus className="h-3 w-3 mr-1" />
                            Série
                          </Button>
                        </div>
                        <div className="space-y-2">
                          {exercise.sets.map((set, setIdx) => (
                            <div key={setIdx} className="flex gap-2">
                              <Input
                                placeholder="Reps"
                                value={set.reps}
                                onChange={(e) => {
                                  const updated = [...exercises];
                                  updated[idx].sets[setIdx].reps = e.target.value;
                                  setExercises(updated);
                                }}
                                className="w-24"
                              />
                              <Input
                                placeholder="Peso (kg)"
                                type="number"
                                value={set.weight}
                                onChange={(e) => {
                                  const updated = [...exercises];
                                  updated[idx].sets[setIdx].weight = parseFloat(e.target.value);
                                  setExercises(updated);
                                }}
                                className="flex-1"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeExercise(idx)}
                      className="ml-2"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
