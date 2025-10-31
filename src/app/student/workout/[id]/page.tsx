import { mockWorkouts, mockExercises } from "@/lib/mock-data"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Check, Repeat, Weight, ArrowLeft, MoreVertical, Play, Pause } from "lucide-react"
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
    <div className="pb-20">
      <div className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm z-10 p-4 flex items-center justify-between">
        <Button asChild variant="ghost" size="icon">
          <Link href="/student/dashboard">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="font-semibold">{exerciseInfo.name}</h1>
        <Button variant="ghost" size="icon">
          <MoreVertical />
        </Button>
      </div>

      <div className="relative aspect-video mt-16 -mx-4">
        <Image src={exerciseInfo.imageUrl!} alt={exerciseInfo.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <Card className="-mt-12 rounded-t-3xl border-0">
        <CardHeader className="text-center">
            <div className="flex justify-center items-center gap-4 text-sm text-muted-foreground">
                <p>Elapsed: 04:30</p>
                <Separator orientation="vertical" className="h-4" />
                <p>Kcal: 320</p>
                <Separator orientation="vertical" className="h-4" />
                <p>Set: 2/5</p>
            </div>
            <div className="text-7xl font-bold font-mono tracking-tighter">01:30</div>
        </CardHeader>
        <CardContent className="flex justify-center items-center gap-4">
            <Button variant="outline" size="icon" className="w-16 h-16 rounded-full">
                <Pause className="h-8 w-8"/>
            </Button>
            <Button size="icon" className="w-20 h-20 rounded-full shadow-lg shadow-primary/50">
                <Play className="h-10 w-10 ml-1"/>
            </Button>
            <Button variant="outline" size="icon" className="w-16 h-16 rounded-full">
                <Check className="h-8 w-8"/>
            </Button>
        </CardContent>
      </Card>
        
      <div className="p-4 space-y-4">
        <h2 className="font-semibold text-lg">Suas Séries</h2>
         {currentExerciseData.sets.map((set, index) => (
             <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-card border">
                <div className="flex items-center gap-4">
                    <span className="font-bold text-lg text-primary">{index + 1}</span>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Repeat className="h-4 w-4" />
                        <span>{set.reps} reps</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Weight className="h-4 w-4" />
                        <span>{set.weight} kg</span>
                    </div>
                </div>
                <Button size="icon" variant={set.completed ? "secondary" : "outline"} className="rounded-full">
                    <Check className="h-5 w-5" />
                </Button>
            </div>
        ))}
      </div>
    </div>
  )
}
