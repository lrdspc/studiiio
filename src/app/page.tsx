import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Activity, Dumbbell, LineChart, Target } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
  {
    icon: <Dumbbell className="h-8 w-8 text-primary" />,
    title: 'Planejamento de Treino',
    description: 'Crie e gerencie planos de treino personalizados para cada aluno com facilidade.',
  },
  {
    icon: <Activity className="h-8 w-8 text-primary" />,
    title: 'Biblioteca de Exercícios',
    description: 'Navegue por uma vasta biblioteca de exercícios com instruções detalhadas e vídeos.',
  },
  {
    icon: <LineChart className="h-8 w-8 text-primary" />,
    title: 'Acompanhamento de Progresso',
    description: 'Visualize o progresso com gráficos intuitivos de carga, frequência e performance.',
  },
  {
    icon: <Target className="h-8 w-8 text-primary" />,
    title: 'Recomendações com IA',
    description: 'Receba sugestões de treinos e exercícios baseados em seus objetivos e nível de fitness.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-image");

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover object-center"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 container px-4 md:px-6 text-white">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter mb-4">
              Fitness Primeiro
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-neutral-200 mb-8">
              A plataforma completa para Personal Trainers e alunos. Otimize seus treinos, acompanhe o progresso e alcance seus objetivos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                <Link href="/trainer/dashboard">Acessar como Personal</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-bold">
                <Link href="/student/dashboard">Acessar como Aluno</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
              Funcionalidades Principais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-accent rounded-full p-3 w-fit mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-muted py-6">
        <div className="container text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Fitness Primeiro. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
