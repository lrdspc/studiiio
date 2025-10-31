"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"

const workoutFrequencyData = [
  { month: "Jan", days: 12 },
  { month: "Fev", days: 15 },
  { month: "Mar", days: 18 },
  { month: "Abr", days: 13 },
  { month: "Mai", days: 16 },
  { month: "Jun", days: 20 },
]

const frequencyConfig = {
  days: {
    label: "Dias Treinados",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const volumeData = [
    { week: 'Semana 1', volume: 1860 },
    { week: 'Semana 2', volume: 3050 },
    { week: 'Semana 3', volume: 2370 },
    { week: 'Semana 4', volume: 3200 },
]

const volumeConfig = {
    volume: {
        label: "Volume (kg)",
        color: "hsl(var(--secondary))",
    },
} satisfies ChartConfig

export default function ProgressPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Meu Progresso</h1>
      <p className="text-muted-foreground">Acompanhe sua evolução ao longo do tempo.</p>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Frequência de Treinos</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={frequencyConfig} className="min-h-[250px] w-full">
                <BarChart data={workoutFrequencyData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="days" fill="var(--color-days)" radius={4} />
                </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Progressão de Volume (Supino)</CardTitle>
          </CardHeader>
          <CardContent>
             <ChartContainer config={volumeConfig} className="min-h-[250px] w-full">
                <LineChart data={volumeData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="week" tickLine={false} tickMargin={10} axisLine={false} />
                    <YAxis domain={['dataMin - 500', 'dataMax + 500']} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="volume" stroke="var(--color-volume)" strokeWidth={3} />
                </LineChart>
             </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
