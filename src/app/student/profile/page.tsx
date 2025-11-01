import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { mockUsers } from "@/lib/mock-data"
import type { Student } from "@/lib/types"
import { Settings, User, Bell, LogOut, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const student = mockUsers.find(u => u.id === 'student-1') as Student;
  const initials = student.name.split(' ').map(n => n[0]).join('');

  const menuItems = [
      {icon: User, label: "Edit Profile", href: "#"},
      {icon: Bell, label: "Notifications", href: "#"},
      {icon: Settings, label: "Settings", href: "#"},
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-20">
      
      <Card>
        <CardHeader className="text-center items-center pt-8">
            <Avatar className="h-24 w-24 mx-auto mb-2 border-4 border-primary">
                {student.avatarUrl && <AvatarImage src={student.avatarUrl} alt={student.name} />}
                <AvatarFallback className="text-3xl bg-muted">{initials}</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-headline font-bold">{student.name}</h1>
            <p className="text-muted-foreground">{student.email}</p>
        </CardHeader>
        <CardContent className="space-y-2">
            {menuItems.map(item => (
                <Link href={item.href} key={item.label}>
                    <div className="flex items-center p-4 rounded-lg hover:bg-accent">
                        <item.icon className="h-5 w-5 mr-4 text-muted-foreground" />
                        <span className="flex-1 font-semibold">{item.label}</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                </Link>
            ))}
        </CardContent>
      </Card>
      
      <Link href="/">
        <Card>
            <CardContent className="p-0">
                <div className="flex items-center p-4">
                    <LogOut className="h-5 w-5 mr-4 text-destructive" />
                    <span className="font-semibold text-destructive">Logout</span>
                </div>
            </CardContent>
        </Card>
      </Link>
    </div>
  )
}
