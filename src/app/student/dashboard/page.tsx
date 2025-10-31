import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockUsers, mockWorkouts, mockExercises } from "@/lib/mock-data"
import type { Student, Workout } from "@/lib/types"
import { ArrowRight, Bot, Dumbbell, Flame, Target, Zap, Trophy, ChevronLeft, ChevronRight, GripVertical } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { AIWorkoutSuggester } from "./_components/ai-workout-suggester"
import { Progress } from "@/components/ui/progress"
import { Progress as CircularProgress } from "@/components/ui/circular-progress";


function ActivityCalendar() {
  const today = 19;
  const days = Array.from({ length: 7 }, (_, i) => today - 3 + i);
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">Maio 2024</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="flex justify-between text-center text-sm text-muted-foreground">
        {weekDays.map((day, i) => (
          <div key={i} className="w-8">{day}</div>
        ))}
      </div>
      <div className="flex justify-between text-center">
        {days.map((day) => (
          <div key={day} className={`w-9 h-9 flex items-center justify-center rounded-full font-semibold ${day === today ? 'bg-primary text-primary-foreground' : ''}`}>
            {day}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function StudentDashboard() {
  const student = mockUsers.find(u => u.id === 'student-1') as Student
  const currentWorkout = mockWorkouts.find(w => w.id === student.currentWorkoutId) as Workout

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-muted-foreground">Bem-vindo(a) de volta,</p>
          <h1 className="text-2xl font-bold">{student.name.split(' ')[0]}!</h1>
        </div>
         <Button asChild variant="ghost" className="h-12 w-12 rounded-full">
            <Link href="/student/profile">
                <Image src={student.avatarUrl!} alt={student.name} width={48} height={48} className="rounded-full" />
            </Link>
         </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Sua Atividade</CardTitle>
           <Button variant="ghost" size="icon">
              <GripVertical className="h-5 w-5"/>
           </Button>
        </CardHeader>
        <CardContent>
          <ActivityCalendar />
        </CardContent>
      </Card>

      <Card className="bg-card">
        <CardHeader>
            <div className="flex items-center gap-3">
                <Trophy className="h-6 w-6 text-primary"/>
                <CardTitle>Desafio de Hoje</CardTitle>
            </div>
          <CardDescription>Faça seu treino antes das 21:00</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-background">
                <Image src="https://picsum.photos/seed/running-challenge/200/200" alt="Running challenge" width={60} height={60} className="rounded-lg" />
                <div>
                    <p className="font-semibold">Corrida Matinal</p>
                    <p className="text-sm text-muted-foreground">3km em 20 minutos</p>
                </div>
                <Button size="icon" variant="ghost" className="ml-auto">
                    <ArrowRight className="h-5 w-5" />
                </Button>
            </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Passos</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2">
                <Flame className="h-6 w-6 text-secondary"/>
                <p className="text-xl font-bold">1.842</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Minhas Metas</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                 <p className="text-sm text-muted-foreground">Você está quase lá!</p>
                 <Progress value={85} />
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Calorias</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-around">
            <div className="relative">
                <CircularProgress value={75} className="w-32 h-32" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-2xl font-bold">1280</p>
                    <p className="text-sm text-muted-foreground">Kcal</p>
                </div>
            </div>
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <div>
                        <p className="text-muted-foreground">Meta</p>
                        <p className="font-semibold">1800 Kcal</p>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-secondary" />
                    <div>
                        <p className="text-muted-foreground">Queimadas</p>
                        <p className="font-semibold">520 Kcal</p>
                    </div>
                </div>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seu Plano</CardTitle>
          <CardDescription>
            {currentWorkout ? `Seu treino de hoje é ${currentWorkout.name}` : "Você não tem um treino ativo."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {currentWorkout ? (
                <div className="p-4 rounded-lg bg-primary/20">
                     <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-muted-foreground">Treino Inferior</p>
                            <p className="font-bold text-lg">Lower Body</p>
                             <p className="text-sm text-muted-foreground mt-2">Cardio: 10 mins</p>
                        </div>
                        <div className="relative">
                            <CircularProgress value={60} className="w-16 h-16" strokeWidth={8} />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Zap className="h-6 w-6 text-primary"/>
                            </div>
                        </div>
                     </div>
                     <div className="mt-4">
                        <Image src="https://picsum.photos/seed/man-exercising/300/150" alt="Man exercising" width={300} height={150} className="rounded-lg object-cover w-full h-24" />
                     </div>
                </div>
            ) : (
                 <p>Peça ao seu personal para criar um treino!</p>
            )}
           <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
            <Link href={`/student/workout/${currentWorkout?.id || 'current'}`}>
              Começar Treino <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
      
    </div>
  )
}
