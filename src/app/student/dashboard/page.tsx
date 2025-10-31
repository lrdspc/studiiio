import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockUsers, mockWorkouts, mockExercises } from "@/lib/mock-data"
import type { Student, Workout } from "@/lib/types"
import { ArrowRight, Bot, Dumbbell } from "lucide-react"
import Link from "next/link"
import { AIWorkoutSuggester } from "./_components/ai-workout-suggester"

export default function StudentDashboard() {
  const student = mockUsers.find(u => u.id === 'student-1') as Student
  const currentWorkout = mockWorkouts.find(w => w.id === student.currentWorkoutId) as Workout

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Bem-vindo(a), {student.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Pronto para o treino de hoje?</p>
      </div>

      <Card className="bg-primary text-primary-foreground shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Seu Treino de Hoje</CardTitle>
          {currentWorkout && <CardDescription className="text-primary-foreground/80">{currentWorkout.name}</CardDescription>}
        </CardHeader>
        <CardContent>
          {currentWorkout ? (
            <div className="space-y-4">
              <ul className="space-y-2">
                {currentWorkout.exercises.map(({ exerciseId }) => {
                  const exercise = mockExercises.find(e => e.id === exerciseId)
                  return (
                    <li key={exerciseId} className="flex items-center gap-2">
                      <Dumbbell className="h-4 w-4 text-secondary" />
                      <span>{exercise?.name}</span>
                    </li>
                  )
                })}
              </ul>
              <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold">
                <Link href={`/student/workout/${currentWorkout.id}`}>
                  Começar Treino <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <p>Você não tem um treino ativo. Peça ao seu personal para criar um!</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-3">
                <Bot className="h-6 w-6 text-primary"/>
                <CardTitle className="font-headline">Recomendações com IA</CardTitle>
            </div>
          <CardDescription>Não sabe por onde começar? Deixe nossa IA gerar um treino para você.</CardDescription>
        </CardHeader>
        <CardContent>
          <AIWorkoutSuggester />
        </CardContent>
      </Card>
    </div>
  )
}
