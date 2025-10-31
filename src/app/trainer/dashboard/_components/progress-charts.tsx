"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { day: "Segunda", workouts: 4, goal: 6 },
  { day: "Terça", workouts: 5, goal: 6 },
  { day: "Quarta", workouts: 3, goal: 6 },
  { day: "Quinta", workouts: 6, goal: 6 },
  { day: "Sexta", workouts: 4, goal: 6 },
  { day: "Sábado", workouts: 2, goal: 6 },
  { day: "Domingo", workouts: 1, goal: 6 },
]

const chartConfig = {
  workouts: {
    label: "Treinos Concluídos",
    color: "hsl(var(--primary))",
  },
  goal: {
    label: "Meta",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig

export function ProgressCharts() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart data={chartData} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="workouts" fill="var(--color-workouts)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
