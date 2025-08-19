"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  Home,
  MessageSquare,
  Settings,
  User,
  Bell,
  Search,
  ChevronRight,
  Clock,
} from "lucide-react"

export function UVGDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "courses", label: "Cursos", icon: BookOpen },
    { id: "grades", label: "Calificaciones", icon: GraduationCap },
    { id: "calendar", label: "Calendario", icon: Calendar },
    { id: "assignments", label: "Tareas", icon: FileText },
    { id: "messages", label: "Mensajes", icon: MessageSquare },
    { id: "profile", label: "Perfil", icon: User },
    { id: "settings", label: "Configuración", icon: Settings },
  ]

  const courses = [
    {
      id: 1,
      name: "Cálculo Diferencial e Integral",
      code: "MAT-101",
      professor: "Dr. María González",
      progress: 75,
      nextAssignment: "Examen Parcial 2",
      dueDate: "2024-01-25",
      color: "bg-primary",
    },
    {
      id: 2,
      name: "Programación Orientada a Objetos",
      code: "CC-201",
      professor: "Ing. Carlos Rodríguez",
      progress: 60,
      nextAssignment: "Proyecto Final",
      dueDate: "2024-01-30",
      color: "bg-secondary",
    },
    {
      id: 3,
      name: "Física General",
      code: "FIS-101",
      professor: "Dr. Ana Martínez",
      progress: 85,
      nextAssignment: "Laboratorio 5",
      dueDate: "2024-01-22",
      color: "bg-chart-3",
    },
    {
      id: 4,
      name: "Historia de Guatemala",
      code: "HIS-101",
      professor: "Lic. Roberto Pérez",
      progress: 90,
      nextAssignment: "Ensayo Final",
      dueDate: "2024-02-05",
      color: "bg-chart-4",
    },
  ]

  const upcomingAssignments = [
    {
      id: 1,
      title: "Laboratorio 5 - Física General",
      course: "FIS-101",
      dueDate: "2024-01-22",
      priority: "high",
    },
    {
      id: 2,
      title: "Examen Parcial 2 - Cálculo",
      course: "MAT-101",
      dueDate: "2024-01-25",
      priority: "high",
    },
    {
      id: 3,
      title: "Proyecto Final - POO",
      course: "CC-201",
      dueDate: "2024-01-30",
      priority: "medium",
    },
  ]

  const announcements = [
    {
      id: 1,
      title: "Cambio de horario - Laboratorio de Física",
      course: "FIS-101",
      date: "2024-01-18",
      content: "El laboratorio del viernes se trasladará al aula 205.",
    },
    {
      id: 2,
      title: "Material adicional disponible",
      course: "MAT-101",
      date: "2024-01-17",
      content: "Se ha subido material de apoyo para el próximo examen.",
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 bg-sidebar border-r border-sidebar-border">
        {/* UVG Header */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-sidebar-foreground">UVG</h1>
              <p className="text-sm text-muted-foreground">Campus Central</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeSection === item.id
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">Bienvenido de vuelta, Juan Pérez</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Buscar
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Avatar>
                <AvatarImage src="/student-avatar.png" />
                <AvatarFallback>JP</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Courses */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-2xl font-bold">4</p>
                        <p className="text-sm text-muted-foreground">Cursos Activos</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-secondary" />
                      <div>
                        <p className="text-2xl font-bold">3</p>
                        <p className="text-sm text-muted-foreground">Tareas Pendientes</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <GraduationCap className="w-5 h-5 text-chart-3" />
                      <div>
                        <p className="text-2xl font-bold">77.5</p>
                        <p className="text-sm text-muted-foreground">Promedio General</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Courses Grid */}
              <Card>
                <CardHeader>
                  <CardTitle>Mis Cursos</CardTitle>
                  <CardDescription>Progreso y próximas actividades</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {courses.map((course) => (
                      <Card key={course.id} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className={`w-3 h-3 rounded-full ${course.color}`} />
                            <Badge variant="secondary">{course.code}</Badge>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">{course.name}</h3>
                          <p className="text-xs text-muted-foreground mb-3">{course.professor}</p>

                          <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                              <span>Progreso</span>
                              <span>{course.progress}%</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${course.color}`}
                                style={{ width: `${course.progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="mt-3 pt-3 border-t border-border">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">Próximo:</span>
                              <span className="font-medium">{course.nextAssignment}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs mt-1">
                              <span className="text-muted-foreground">Fecha:</span>
                              <span className="text-destructive">{course.dueDate}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Sidebar Info */}
            <div className="space-y-6">
              {/* Upcoming Assignments */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>Próximas Entregas</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingAssignments.map((assignment) => (
                    <div key={assignment.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          assignment.priority === "high" ? "bg-destructive" : "bg-secondary"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{assignment.title}</p>
                        <p className="text-xs text-muted-foreground">{assignment.course}</p>
                        <p className="text-xs text-destructive mt-1">{assignment.dueDate}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Ver Todas las Tareas
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Announcements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5" />
                    <span>Anuncios</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {announcements.map((announcement) => (
                    <div key={announcement.id} className="p-3 rounded-lg bg-muted/50">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          {announcement.course}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{announcement.date}</span>
                      </div>
                      <h4 className="text-sm font-medium mb-1">{announcement.title}</h4>
                      <p className="text-xs text-muted-foreground">{announcement.content}</p>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Ver Todos los Anuncios
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Acciones Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contactar Profesor
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <Calendar className="w-4 h-4 mr-2" />
                    Ver Horario
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    <FileText className="w-4 h-4 mr-2" />
                    Subir Tarea
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
