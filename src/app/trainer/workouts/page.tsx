import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockWorkouts, mockUsers } from "@/lib/mock-data"
import { PlusCircle, User, Calendar, Dumbbell } from "lucide-react"
import type { Student } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function WorkoutsPage() {
  const students = mockUsers.filter(u => u.role === 'student') as Student[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold">Fichas de Treino</h1>
        <Button asChild>
          <Link href="/trainer/workouts/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Criar Nova Ficha
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockWorkouts.map((workout) => {
          const student = students.find(s => s.id === workout.studentId);
          return (
            <Card key={workout.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{workout.name}</CardTitle>
                {student && (
                  <CardDescription className="flex items-center gap-2">
                    <User className="h-4 w-4" /> {student.name}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="flex-grow space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Dumbbell className="h-4 w-4" />
                    <span>{workout.exercises.length} exercícios</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Atribuído em: {new Date(workout.assignedDate).toLocaleDateString('pt-BR')}</span>
                  </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Ver Detalhes</Button>
              </CardFooter>
            </Card>
          );
        })}
         <Card className="flex flex-col items-center justify-center text-center border-dashed">
            <CardHeader>
                <CardTitle className="font-headline">Criar Nova Ficha</CardTitle>
                <CardDescription>Use nosso construtor para montar um novo treino.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild size="lg">
                  <Link href="/trainer/workouts/new">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Iniciar
                  </Link>
                </Button>
            </CardContent>
         </Card>
      </div>
    </div>
  )
}
