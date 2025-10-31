import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { mockUsers } from "@/lib/mock-data"
import type { Student } from "@/lib/types"

export default function ProfilePage() {
  const student = mockUsers.find(u => u.id === 'student-1') as Student;
  const initials = student.name.split(' ').map(n => n[0]).join('');

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-20">
      <h1 className="text-3xl font-headline font-bold text-center">Meu Perfil</h1>
      
      <Card>
        <CardHeader className="text-center items-center">
            <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-primary">
                <AvatarImage src={student.avatarUrl} alt={student.name} />
                <AvatarFallback className="text-3xl bg-muted">{initials}</AvatarFallback>
            </Avatar>
            <Button variant="outline" size="sm">Alterar Foto</Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome</Label>
            <Input id="name" defaultValue={student.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={student.email} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Nova Senha</Label>
            <Input id="password" type="password" placeholder="Deixe em branco para não alterar" />
          </div>
          <Button className="w-full font-bold">Salvar Alterações</Button>
        </CardContent>
      </Card>
    </div>
  )
}
