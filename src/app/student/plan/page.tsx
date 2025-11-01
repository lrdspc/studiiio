import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress as CircularProgress } from "@/components/ui/circular-progress";
import { mockExercises, mockUsers, mockWorkouts } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Student, Workout } from "@/lib/types";
import { Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function PlanPage() {
    const student = mockUsers.find(u => u.id === 'student-1') as Student
    const currentWorkout = mockWorkouts.find(w => w.id === student.currentWorkoutId) as Workout
    const manExercisingImage = PlaceHolderImages.find(img => img.id === 'man-exercising');


    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold">Your plan</h2>

            <Card className="bg-primary/20 overflow-hidden">
                <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-muted-foreground">Progress</p>
                            <CardTitle className="font-bold text-2xl">Lower Body</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">Cardio: 10 mins</p>
                            <div className="flex items-center gap-2 mt-4 text-sm font-semibold">
                                <Zap className="h-4 w-4 text-primary" />
                                538 CALORIES
                            </div>
                        </div>
                        <div className="relative w-24 h-24">
                           {manExercisingImage && 
                             <Image 
                                src={manExercisingImage.imageUrl} 
                                alt={manExercisingImage.description} 
                                layout="fill" 
                                className="object-cover rounded-lg" 
                                data-ai-hint={manExercisingImage.imageHint}
                             />
                           }
                           <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-lg">
                             <div className="relative">
                                <CircularProgress value={72} strokeWidth={4} className="w-16 h-16 text-white" />
                                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">72%</div>
                             </div>
                           </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
                <Button variant="default" className="shrink-0 rounded-full">All workouts</Button>
                <Button variant="outline" className="shrink-0 rounded-full">Lower body</Button>
                <Button variant="outline" className="shrink-0 rounded-full">Upper body</Button>
            </div>

            <div className="space-y-4">
                {mockWorkouts.map(workout => {
                    const exercise = mockExercises.find(e => e.id === workout.exercises[0].exerciseId);
                    return (
                    <Link href={`/student/workout/${workout.id}`} key={workout.id}>
                        <Card className="bg-secondary/10 overflow-hidden">
                            <CardContent className="p-4 flex items-center gap-4">
                                <div className="relative w-24 h-24">
                                     {exercise?.imageUrl && 
                                        <Image src={exercise?.imageUrl} alt={workout.name} layout="fill" className="object-cover rounded-lg" />
                                     }
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <p className="font-semibold">{workout.name}</p>
                                        <div className="text-xs bg-card px-2 py-1 rounded-full">{workout.exercises.reduce((acc, ex) => acc + ex.sets.length, 0) * 5} mins</div>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">Cardio, {workout.exercises.length} exercises</p>
                                    <p className="text-xs text-muted-foreground mt-1">{workout.exercises.map(e => mockExercises.find(me => me.id === e.exerciseId)?.category).join(' / ')}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                )})}
            </div>
        </div>
    )
}
