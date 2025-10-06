"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Clock, User } from "lucide-react"
import { mockActionHistory, getActionTypeColor, getActionTypeLabel, type ActionType } from "@/lib/mock-data"

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<ActionType | "all">("all")

  const filteredHistory = mockActionHistory.filter((action) => {
    const matchesSearch =
      action.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (action.details && action.details.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesType = typeFilter === "all" || action.type === typeFilter

    return matchesSearch && matchesType
  })

  const sortedHistory = [...filteredHistory].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold gradient-text">Historial de Acciones</h1>
        <p className="text-muted-foreground">Registro completo de todas las actividades del sistema</p>
      </div>

      {/* Filters */}
      <Card className="card-gradient">
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>Busca y filtra acciones por diferentes criterios</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por descripción, usuario o detalles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as ActionType | "all")}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <SelectValue placeholder="Tipo de acción" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las acciones</SelectItem>
                <SelectItem value="client_created">Cliente Creado</SelectItem>
                <SelectItem value="client_updated">Cliente Actualizado</SelectItem>
                <SelectItem value="payment_registered">Pago Registrado</SelectItem>
                <SelectItem value="service_renewed">Servicio Renovado</SelectItem>
                <SelectItem value="service_suspended">Servicio Suspendido</SelectItem>
                <SelectItem value="login">Inicio de Sesión</SelectItem>
                <SelectItem value="logout">Cierre de Sesión</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results count */}
      <div className="flex items-center justify-between px-2">
        <p className="text-sm text-muted-foreground">
          Mostrando {sortedHistory.length} de {mockActionHistory.length} acciones
        </p>
      </div>

      {/* History Timeline */}
      <div className="space-y-4">
        {sortedHistory.length === 0 ? (
          <Card className="card-gradient">
            <CardContent className="py-12 text-center text-muted-foreground">No se encontraron acciones</CardContent>
          </Card>
        ) : (
          sortedHistory.map((action, index) => {
            const date = new Date(action.timestamp)
            const showDateHeader =
              index === 0 || new Date(sortedHistory[index - 1].timestamp).toDateString() !== date.toDateString()

            return (
              <div key={action.id} className="animate-slide-in" style={{ animationDelay: `${index * 0.05}s` }}>
                {showDateHeader && (
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
                    <p className="text-sm font-medium text-muted-foreground px-4 py-2 bg-muted rounded-full">
                      {date.toLocaleDateString("es-ES", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <div className="h-px flex-1 bg-gradient-to-r from-border via-border to-transparent" />
                  </div>
                )}

                <Card className="card-hover gradient-border">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      {/* Avatar del usuario */}
                      <Avatar className="h-12 w-12 border-2 border-primary/20 shadow-glow flex-shrink-0">
                        <AvatarFallback className="text-sm font-bold bg-gradient-to-br from-primary to-primary/50">
                          <User className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className={`${getActionTypeColor(action.type)} animate-pulse-glow`}>
                            {getActionTypeLabel(action.type)}
                          </Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>
                              {date.toLocaleTimeString("es-ES", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>

                        <p className="font-medium text-lg">{action.description}</p>

                        {action.details && (
                          <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg border border-border/50">
                            {action.details}
                          </p>
                        )}

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span className="font-medium">{action.user}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
