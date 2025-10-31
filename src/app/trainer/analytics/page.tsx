import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgressCharts } from '../dashboard/_components/progress-charts';
import { Bar, BarChart, Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const volumeData = [
    { month: 'Jan', volume: 1860 },
    { month: 'Fev', volume: 3050 },
    { month: 'Mar', volume: 2370 },
    { month: 'Abr', volume: 730 },
    { month: 'Mai', volume: 2090 },
    { month: 'Jun', volume: 2140 },
]

const volumeConfig = {
    volume: {
        label: "Volume (kg)",
        color: "hsl(var(--secondary))",
    },
} satisfies ChartConfig

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Análise de Progresso</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Consistência de Treino (Todos os Alunos)</CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressCharts />
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Progressão de Volume (Média)</CardTitle>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={volumeConfig} className="min-h-[200px] w-full">
                    <LineChart data={volumeData} accessibilityLayer>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="volume" stroke="var(--color-volume)" strokeWidth={2} dot={false} />
                    </LineChart>
                 </ChartContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
