import { mockWorkouts, mockExercises } from "@/lib/mock-data"
import { notFound } from "next/navigation"
import { WorkoutPlayer } from "./_components/workout-player"

export default function WorkoutPlayerPage({ params }: { params: { id: string } }) {
  const workout = mockWorkouts.find(w => w.id === params.id || params.id === "current") ?? mockWorkouts[0];
  
  if (!workout) {
    notFound();
  }

  return <WorkoutPlayer workout={workout} exercises={mockExercises} />;
}
