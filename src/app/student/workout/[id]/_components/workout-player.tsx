'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { Check, ChevronLeft, ChevronRight, Play, Pause, Square } from 'lucide-react';
import Link from 'next/link';
import type { Workout, Exercise } from '@/lib/types';
import { useApp } from '@/contexts/app-context';

interface WorkoutPlayerProps {
  workout: Workout;
  exercises: Exercise[];
}

export function WorkoutPlayer({ workout, exercises }: WorkoutPlayerProps) {
  const { updateWorkout } = useApp();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [restTimer, setRestTimer] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const currentExerciseData = workout.exercises[currentExerciseIndex];
  const exerciseInfo = exercises.find(e => e.id === currentExerciseData.exerciseId);
  const totalSets = currentExerciseData.sets.length;
  const progress = ((currentExerciseIndex * totalSets + currentSetIndex) / (workout.exercises.length * totalSets)) * 100;

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => setElapsedTime(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (restTimer > 0) {
      const interval = setInterval(() => {
        setRestTimer(prev => {
          if (prev <= 1) {
            setIsResting(false);
            if ('vibrate' in navigator) navigator.vibrate(200);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [restTimer]);

  const handleCompleteSet = () => {
    const updatedWorkout = { ...workout };
    updatedWorkout.exercises[currentExerciseIndex].sets[currentSetIndex].completed = true;
    updateWorkout(updatedWorkout);

    if (currentSetIndex < totalSets - 1) {
      setCurrentSetIndex(prev => prev + 1);
      setRestTimer(currentExerciseData.restTime);
      setIsResting(true);
    } else if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSetIndex(0);
      setRestTimer(workout.exercises[currentExerciseIndex + 1].restTime);
      setIsResting(true);
    }
  };

  const handlePrevExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      setCurrentSetIndex(0);
      setIsResting(false);
      setRestTimer(0);
    }
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentSetIndex(0);
      setIsResting(false);
      setRestTimer(0);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pb-20 bg-background min-h-screen">
      <div className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm z-10 p-4">
        <div className="flex items-center justify-between mb-2">
          <h1 className="font-semibold text-lg">{workout.name}</h1>
          <Button asChild variant="ghost" size="icon">
            <Link href="/student/plan">
              <Square className="h-5 w-5" />
            </Link>
          </Button>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="relative aspect-square mt-20 -mx-4">
        {exerciseInfo?.imageUrl && (
          <Image src={exerciseInfo.imageUrl} alt={exerciseInfo.name} fill className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="p-4 space-y-6 -mt-24 relative z-10">
        <div className="bg-card/80 backdrop-blur-sm p-6 rounded-3xl space-y-4">
          <h2 className="text-2xl font-bold text-center">{exerciseInfo?.name}</h2>
          <p className="text-sm text-muted-foreground text-center">{exerciseInfo?.description}</p>

          <div className="flex justify-around items-baseline">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Tempo</p>
              <p className="text-xl font-semibold">{formatTime(elapsedTime)}</p>
            </div>
            <div className="text-center">
              <p className="text-7xl font-bold font-mono tracking-tighter">
                {isResting ? formatTime(restTimer) : `${currentSetIndex + 1}/${totalSets}`}
              </p>
              <p className="text-sm text-muted-foreground">{isResting ? 'Descanso' : 'Série'}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Reps</p>
              <p className="text-xl font-semibold">{currentExerciseData.sets[currentSetIndex].reps}</p>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handlePrevExercise} disabled={currentExerciseIndex === 0}>
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button size="icon" className="rounded-full h-16 w-16" onClick={() => setIsRunning(!isRunning)}>
              {isRunning ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
            </Button>
            <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handleNextExercise} disabled={currentExerciseIndex === workout.exercises.length - 1}>
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {!isResting && (
            <Button className="w-full rounded-full h-14 text-lg" onClick={handleCompleteSet}>
              <Check className="mr-2 h-6 w-6" />
              Completar Série
            </Button>
          )}
        </div>

        <div className="space-y-2">
          {currentExerciseData.sets.map((set, idx) => (
            <div key={idx} className={`flex items-center justify-between p-3 rounded-lg ${set.completed ? 'bg-primary/20' : 'bg-muted'} ${idx === currentSetIndex ? 'ring-2 ring-primary' : ''}`}>
              <span className="font-semibold">Série {idx + 1}</span>
              <span>{set.reps} reps × {set.weight}kg</span>
              {set.completed && <Check className="h-5 w-5 text-primary" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
