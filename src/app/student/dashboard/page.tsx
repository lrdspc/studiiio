import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight, GripVertical, Flame, Target, Trophy, Bot } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Progress } from "@/components/ui/progress"
import { Progress as CircularProgress } from "@/components/ui/circular-progress";
import { AIWorkoutSuggester } from "./_components/ai-workout-suggester";
import { PlaceHolderImages } from "@/lib/placeholder-images";

function ActivityCalendar() {
  const today = 19;
  const days = Array.from({ length: 7 }, (_, i) => today - 3 + i);
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <Card>
        <CardHeader>
             <div className="flex justify-between items-center">
                <div>
                    <h2 className="font-semibold text-lg">May 2024</h2>
                </div>
                <div className="flex gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
                    <ChevronRight className="h-4 w-4" />
                </Button>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <div className="flex justify-between text-center text-sm text-muted-foreground">
                {weekDays.map((day, i) => (
                <div key={i} className="w-8">{day}</div>
                ))}
            </div>
            <div className="flex justify-between text-center mt-2">
                {days.map((day) => (
                <div key={day} className={`w-9 h-9 flex items-center justify-center rounded-full font-semibold ${day === today ? 'bg-primary text-primary-foreground' : ''}`}>
                    {day}
                </div>
                ))}
            </div>
        </CardContent>
    </Card>
  )
}

export default function StudentDashboard() {
  const runningChallengeImage = PlaceHolderImages.find(img => img.id === 'running-challenge');

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Your Activity</h1>
        </div>
         <Button variant="ghost" size="icon">
              <GripVertical className="h-5 w-5"/>
           </Button>
      </div>

      <ActivityCalendar />

      <Card className="bg-primary/20">
        <CardContent className="p-4">
            <div className="flex items-center gap-4">
                {runningChallengeImage && 
                  <Image 
                    src={runningChallengeImage.imageUrl} 
                    alt={runningChallengeImage.description} 
                    width={60} 
                    height={60} 
                    className="rounded-lg"
                    data-ai-hint={runningChallengeImage.imageHint}
                  />
                }
                <div>
                    <p className="font-semibold">Today's Challenge</p>
                    <p className="text-sm text-muted-foreground">Do your plan before 9:00 AM</p>
                </div>
            </div>
        </CardContent>
      </Card>
      
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          <Button variant="default" className="shrink-0 rounded-full">All</Button>
          <Button variant="outline" className="shrink-0 rounded-full">Running</Button>
          <Button variant="outline" className="shrink-0 rounded-full">Cycling</Button>
      </div>

      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bot className="h-5 w-5 text-primary"/>Sugestão com IA</CardTitle>
            <CardDescription>Não sabe por onde começar? Peça uma sugestão para nossa IA.</CardDescription>
        </CardHeader>
        <CardContent>
            <AIWorkoutSuggester />
        </CardContent>
      </Card>


      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-secondary/20">
            <CardHeader>
                <CardTitle className="text-lg flex justify-between items-center">Steps <Bot className="w-4 h-4" /></CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-3xl font-bold">1840</p>
                <p className="text-sm text-muted-foreground">Steps</p>
            </CardContent>
        </Card>
        <Card className="bg-accent">
            <CardHeader>
                <CardTitle className="text-lg">My Goals</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                 <p className="text-xs text-muted-foreground">Keep it up, you can achieve your goals</p>
                 <Progress value={42} className="h-2" />
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>1200 Kcal</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-around">
            <div className="relative">
                <CircularProgress value={75} strokeWidth={8} className="w-32 h-32" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-2xl font-bold">328</p>
                    <p className="text-sm text-muted-foreground">Burned</p>
                </div>
            </div>
            <div className="space-y-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <div>
                        <p className="text-muted-foreground">Target</p>
                        <p className="font-semibold">1200 Kcal</p>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-secondary" />
                    <div>
                        <p className="text-muted-foreground">Burned</p>
                        <p className="font-semibold">328 Kcal</p>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-muted" />
                    <div>
                        <p className="text-muted-foreground">Remaining</p>
                        <p className="font-semibold">872 Kcal</p>
                    </div>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  )
}
