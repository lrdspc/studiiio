import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { mockWorkouts } from "@/lib/mock-data"
import { Calendar, Timer, Weight, CheckCircle } from "lucide-react"

// Mocking some history data based on workouts
const mockHistory = mockWorkouts.map((workout, index) => ({
  ...workout,
  completedDate: `2024-07-${25 - index * 3}`,
  duration: 45 + index * 5, // in minutes
  totalVolume: workout.exercises.reduce((vol, ex) =>
    vol + ex.sets.reduce((setVol, s) => setVol + (s.weight * parseInt(s.reps, 10) || 0), 0), 0)
}))

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Histórico de Treinos</h1>
      <p className="text-muted-foreground">Veja todos os seus treinos concluídos.</p>
      
      <div className="space-y-4">
        {mockHistory.map(item => (
          <Card key={item.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="font-headline">{item.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-1">
                        <Calendar className="h-4 w-4" />
                        Concluído em: {new Date(item.completedDate).toLocaleDateString('pt-BR')}
                    </CardDescription>
                  </div>
                  <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Timer className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Duração</p>
                  <p className="font-bold">{item.duration} min</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Weight className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Volume Total</p>
                  <p className="font-bold">{item.totalVolume.toLocaleString('pt-BR')} kg</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
