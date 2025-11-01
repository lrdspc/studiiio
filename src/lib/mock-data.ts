import type { Trainer, Student, Exercise, Workout } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const mockUsers: (Trainer | Student)[] = [
  {
    id: 'trainer-1',
    name: 'Carlos treinador',
    email: 'carlos.trainer@example.com',
    role: 'trainer',
    avatarUrl: getImage('trainer-avatar'),
    studentIds: ['student-1', 'student-2', 'student-3'],
  },
  {
    id: 'student-1',
    name: 'Ana Clara',
    email: 'ana.student@example.com',
    role: 'student',
    trainerId: 'trainer-1',
    avatarUrl: getImage('student-avatar-1'),
    currentWorkoutId: 'workout-1',
  },
  {
    id: 'student-2',
    name: 'Bruno Marques',
    email: 'bruno.student@example.com',
    role: 'student',
    trainerId: 'trainer-1',
    avatarUrl: getImage('student-avatar-2'),
    currentWorkoutId: 'workout-2',
  },
  {
    id: 'student-3',
    name: 'Carla Dias',
    email: 'carla.student@example.com',
    role: 'student',
    trainerId: 'trainer-1',
    avatarUrl: getImage('student-avatar-3'),
  },
];

export const mockExercises: Exercise[] = [
    { id: 'ex-1', name: 'Supino Reto', category: 'Peito', description: 'Deite-se em um banco reto, segure a barra com as mãos um pouco mais afastadas que a largura dos ombros.', imageUrl: getImage('exercise-supino') },
    { id: 'ex-2', name: 'Agachamento Livre', category: 'Pernas', description: 'Com a barra nas costas, agache até que suas coxas fiquem paralelas ao chão.', imageUrl: getImage('exercise-agachamento') },
    { id: 'ex-3', name: 'Barra Fixa', category: 'Costas', description: 'Pendure-se em uma barra com as mãos afastadas e puxe o corpo para cima.', imageUrl: getImage('exercise-pullup') },
    { id: 'ex-4', name: 'Desenvolvimento com Halteres', category: 'Ombros', description: 'Sentado em um banco, levante os halteres acima da cabeça.', imageUrl: getImage('exercise-desenvolvimento') },
    { id: 'ex-5', name: 'Rosca Direta', category: 'Bíceps', description: 'Em pé, segure a barra com as palmas para cima e flexione os cotovelos.', imageUrl: getImage('exercise-bicepcurl') },
    { id: 'ex-6', name: 'Tríceps Pulley', category: 'Tríceps', description: 'Em pé, de frente para o aparelho, puxe a barra para baixo até estender os cotovelos.', imageUrl: getImage('exercise-tricepspulley') },
    { id: 'ex-7', name: 'Prancha', category: 'Abdômen', description: 'Mantenha o corpo reto, apoiado nos antebraços e pontas dos pés.', imageUrl: getImage('exercise-plank') },
    { id: 'ex-8', name: 'Corrida na Esteira', category: 'Cardio', description: 'Corra em um ritmo constante na esteira.', imageUrl: getImage('exercise-running') },
    { id: 'ex-9', name: 'Levantamento Terra', category: 'Pernas', description: 'Levante a barra do chão até ficar em pé, mantendo as costas retas.', imageUrl: getImage('exercise-deadlift') },
    { id: 'ex-10', name: 'Flexão de Braço', category: 'Peito', description: 'No chão, com as mãos na largura dos ombros, empurre o corpo para cima.', imageUrl: getImage('exercise-pushup') },
];

export const mockWorkouts: Workout[] = [
  {
    id: 'workout-1',
    name: 'Treino A - Foco em Peito e Tríceps',
    studentId: 'student-1',
    assignedDate: '2024-07-29',
    exercises: [
      { exerciseId: 'ex-1', sets: [{ reps: '12', weight: 60, completed: false }, { reps: '10', weight: 65, completed: false }, { reps: '8', weight: 70, completed: false }], restTime: 60 },
      { exerciseId: 'ex-10', sets: [{ reps: '15', weight: 0, completed: false }, { reps: '15', weight: 0, completed: false }, { reps: '15', weight: 0, completed: false }], restTime: 45 },
      { exerciseId: 'ex-6', sets: [{ reps: '12', weight: 20, completed: false }, { reps: '12', weight: 20, completed: false }, { reps: '10', weight: 25, completed: false }], restTime: 45 },
    ],
  },
  {
    id: 'workout-2',
    name: 'Treino B - Foco em Costas e Bíceps',
    studentId: 'student-2',
    assignedDate: '2024-07-28',
    exercises: [
      { exerciseId: 'ex-3', sets: [{ reps: '8', weight: 0, completed: false }, { reps: '8', weight: 0, completed: false }, { reps: 'max', weight: 0, completed: false }], restTime: 90 },
      { exerciseId: 'ex-5', sets: [{ reps: '10', weight: 15, completed: false }, { reps: '10', weight: 15, completed: false }, { reps: '10', weight: 15, completed: false }], restTime: 60 },
    ],
  },
];
