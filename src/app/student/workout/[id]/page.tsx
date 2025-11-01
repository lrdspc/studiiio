import { mockWorkouts, mockExercises } from "@/lib/mock-data"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Check, Repeat, Weight, ArrowLeft, MoreVertical, Play, Pause, Square } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function WorkoutPlayerPage({ params }: { params: { id: string } }) {
  const workout = mockWorkouts.find(w => w.id === params.id || params.id === "current") ?? mockWorkouts[0];
  
  if (!workout) {
    notFound();
  }

  const currentExerciseData = workout.exercises[0];
  const exerciseInfo = mockExercises.find(e => e.id === currentExerciseData.exerciseId);
  
  if(!exerciseInfo){
    notFound();
  }

  return (
    <div className="pb-20 bg-background min-h-screen">
      <div className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm z-10 p-4 flex items-center justify-between">
        <h1 className="font-semibold text-lg">Your Workout</h1>
        <div className="flex items-center gap-2">
            <p className="text-sm font-semibold">328 <span className="text-muted-foreground">Kcal Burned</span></p>
            <Button asChild variant="ghost" size="icon">
                <Link href="/student/plan">
                    <Square />
                </Link>
            </Button>
        </div>
      </div>

      <div className="relative aspect-square mt-16 -mx-4">
        <Image src={exerciseInfo.imageUrl!} alt={exerciseInfo.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="p-4 space-y-6 -mt-24 relative z-10">
        <div className="bg-card/80 backdrop-blur-sm p-6 rounded-3xl text-center space-y-4">
            <div className="flex justify-around items-baseline">
                <div>
                    <p className="text-sm text-muted-foreground">Elapsed</p>
                    <p className="text-xl font-semibold">04:30</p>
                </div>
                <div>
                    <p className="text-7xl font-bold font-mono tracking-tighter">01:30</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Set</p>
                    <p className="text-xl font-semibold">2/5</p>
                </div>
            </div>
            
            <div className="flex justify-center items-center gap-4">
                <Button variant="outline" className="rounded-full w-14 h-14 p-0"><Repeat className="h-6 w-6" /></Button>
                <Button className="rounded-full w-14 h-14 p-0"><Dumbbell className="h-6 w-6" /></Button>
                <Button variant="outline" className="rounded-full w-14 h-14 p-0"><Weight className="h-6 w-6" /></Button>
                <Button variant="outline" className="rounded-full w-14 h-14 p-0"><Check className="h-6 w-6" /></Button>
            </div>
        </div>
      </div>
    </div>
  )
}
