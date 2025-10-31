import { mockWorkouts, mockExercises } from "@/lib/mock-data"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Check, Timer, Repeat, Weight, Info } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"

export default function WorkoutPlayerPage({ params }: { params: { id: string } }) {
  const workout = mockWorkouts.find(w => w.id === params.id || params.id === "current")
  if (!workout) {
    // If it is 'current' maybe find the user's current workout
    const currentWorkout = mockWorkouts[0]; // fallback
    if(!currentWorkout) notFound();
    // re-assign
    Object.assign(workout || {}, currentWorkout);
  }

  // Assuming we are on the first exercise
  const currentExerciseData = workout.exercises[0];
  const exerciseInfo = mockExercises.find(e => e.id === currentExerciseData.exerciseId);
  const totalSets = workout.exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
  const completedSets = 1; // mock
  const progressPercentage = (completedSets / totalSets) * 100;

  if(!exerciseInfo){
    notFound();
  }

  return (
    <div className="space-y-6">
        <div className="space-y-2">
            <h1 className="text-3xl font-headline font-bold">{workout.name}</h1>
            <Progress value={progressPercentage} />
            <p className="text-sm text-muted-foreground text-center">{completedSets} de {totalSets} séries concluídas</p>
        </div>
      
        <Card className="overflow-hidden">
            {exerciseInfo.imageUrl && (
                <div className="relative aspect-video">
                    <Image src={exerciseInfo.imageUrl} alt={exerciseInfo.name} fill className="object-cover" />
                </div>
            )}
            <CardHeader>
                <CardTitle className="font-headline text-2xl">{exerciseInfo.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-2 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">Séries</p>
                        <p className="text-lg font-bold">{currentExerciseData.sets.length}</p>
                    </div>
                    <div className="p-2 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">Repetições</p>
                        <p className="text-lg font-bold">{currentExerciseData.sets[0].reps}</p>
                    </div>
                    <div className="p-2 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">Descanso</p>
                        <p className="text-lg font-bold">{currentExerciseData.restTime}s</p>
                    </div>
                </div>

                <Separator />
                
                <div className="space-y-3">
                    {currentExerciseData.sets.map((set, index) => (
                         <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background border">
                            <div className="flex items-center gap-4">
                                <span className="font-bold text-lg">{index + 1}</span>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Repeat className="h-4 w-4" />
                                    <span>{set.reps} reps</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Weight className="h-4 w-4" />
                                    <span>{set.weight} kg</span>
                                </div>
                            </div>
                            <Button size="icon" variant={set.completed ? "secondary" : "outline"}>
                                <Check className="h-5 w-5" />
                            </Button>
                        </div>
                    ))}
                </div>

                <div className="mt-6 p-4 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg text-center">
                    <p className="font-bold text-yellow-800 dark:text-yellow-200">Timer de Descanso</p>
                    <p className="text-4xl font-bold font-mono text-yellow-900 dark:text-yellow-100">01:30</p>
                    <Button variant="ghost" size="sm" className="text-yellow-800 dark:text-yellow-200">Começar</Button>
                </div>

            </CardContent>
        </Card>
        
        <Accordion type="single" collapsible>
            <AccordionItem value="next-exercises">
                <AccordionTrigger className="text-lg font-semibold">Próximos Exercícios</AccordionTrigger>
                <AccordionContent>
                    <ul className="space-y-3">
                        {workout.exercises.slice(1).map(ex => {
                            const info = mockExercises.find(e => e.id === ex.exerciseId)
                            return (
                                <li key={ex.exerciseId} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                                    <p className="font-medium">{info?.name}</p>
                                    <p className="text-sm text-muted-foreground">{ex.sets.length} séries</p>
                                </li>
                            )
                        })}
                    </ul>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </div>
  )
}
