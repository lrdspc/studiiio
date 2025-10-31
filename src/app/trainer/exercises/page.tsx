import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { mockExercises } from "@/lib/mock-data";
import type { ExerciseCategory } from "@/lib/types";
import { Search } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const categories: ExerciseCategory[] = ['Peito', 'Costas', 'Pernas', 'Ombros', 'Bíceps', 'Tríceps', 'Abdômen', 'Cardio'];

export default function ExercisesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Biblioteca de Exercícios</h1>
        <p className="text-muted-foreground">Navegue e encontre os melhores exercícios para seus alunos.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar exercício..." className="pl-10" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            {categories.map(category => (
                <Button key={category} variant="outline" className="shrink-0">{category}</Button>
            ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockExercises.map(exercise => (
          <Card key={exercise.id} className="overflow-hidden">
            <CardHeader className="p-0">
              {exercise.imageUrl && (
                <div className="aspect-video relative">
                    <Image src={exercise.imageUrl} alt={exercise.name} fill className="object-cover" />
                </div>
              )}
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="font-headline text-lg mb-1">{exercise.name}</CardTitle>
              <CardDescription>{exercise.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
