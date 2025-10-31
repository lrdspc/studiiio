export type UserRole = 'trainer' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Student extends User {
  role: 'student';
  trainerId: string;
  currentWorkoutId?: string;
}

export interface Trainer extends User {
  role: 'trainer';
  studentIds: string[];
}

export type ExerciseCategory = 'Peito' | 'Costas' | 'Pernas' | 'Ombros' | 'Bíceps' | 'Tríceps' | 'Abdômen' | 'Cardio';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface WorkoutSet {
  reps: string;
  weight: number;
  completed: boolean;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: WorkoutSet[];
  restTime: number; // in seconds
  notes?: string;
}

export interface Workout {
  id: string;
  name:string;
  studentId: string;
  exercises: WorkoutExercise[];
  assignedDate: string;
}

export interface WorkoutHistory extends Workout {
  completedDate: string;
  duration: number; // in minutes
}
