'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dumbbell } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/contexts/app-context';
import { mockUsers } from '@/lib/mock-data';

export default function LoginPage() {
  const router = useRouter();
  const { setCurrentUser } = useApp();

  const handleQuickAccess = (role: 'student' | 'trainer') => {
    const user = mockUsers.find(u => u.role === role);
    if (user) {
      setCurrentUser(user);
      router.push(role === 'student' ? '/student/dashboard' : '/trainer/dashboard');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Dumbbell className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-3xl font-headline font-bold text-center mb-2">
          Fitness Primeiro
        </h1>
        <p className="text-muted-foreground text-center mb-8">
          Seu parceiro de treino definitivo.
        </p>

        <Tabs defaultValue="student" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="student">Aluno</TabsTrigger>
            <TabsTrigger value="personal">Personal</TabsTrigger>
          </TabsList>
          <TabsContent value="student">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Login do Aluno</CardTitle>
                <CardDescription>
                  Acesse sua área para ver seus treinos e progresso.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="student-email">Email</Label>
                  <Input
                    id="student-email"
                    type="email"
                    placeholder="seu@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student-password">Senha</Label>
                  <Input id="student-password" type="password" />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Button className="w-full" disabled>Entrar</Button>
                 <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      ou
                    </span>
                  </div>
                </div>
                <Button variant="secondary" className="w-full font-bold" onClick={() => handleQuickAccess('student')}>
                  Acesso Rápido (Aluno)
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Login do Personal</CardTitle>
                <CardDescription>
                  Acesse para gerenciar seus alunos e treinos.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="trainer-email">Email</Label>
                  <Input
                    id="trainer-email"
                    type="email"
                    placeholder="seu@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trainer-password">Senha</Label>
                  <Input id="trainer-password" type="password" />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Button className="w-full" disabled>Entrar</Button>
                 <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      ou
                    </span>
                  </div>
                </div>
                 <Button variant="secondary" className="w-full font-bold" onClick={() => handleQuickAccess('trainer')}>
                  Acesso Rápido (Personal)
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
         <footer className="text-center text-muted-foreground mt-8 text-sm">
          <p>&copy; {new Date().getFullYear()} Fitness Primeiro. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
}
