"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Empty } from "@/components/ui/empty"
import { Search, UserPlus, Eye, Mail, Phone } from "lucide-react"
import { mockClients, getClientStatusColor, getClientStatusLabel, type ClientStatus } from "@/lib/mock-data"

export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<ClientStatus | "all">("all")

  const filteredClients = mockClients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.phone.includes(searchTerm)

    const matchesStatus = statusFilter === "all" || client.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">Gestión de Clientes</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Administra todos los clientes del sistema</p>
        </div>
        <Button asChild className="w-full sm:w-auto gradient-animated text-white">
          <Link href="/admin/clients/new">
            <UserPlus className="h-4 w-4 mr-2" />
            Nuevo Cliente
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card className="card-hover gradient-border">
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Filtros</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Busca y filtra clientes por diferentes criterios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, email o teléfono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as ClientStatus | "all")}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="active">Activos</SelectItem>
                <SelectItem value="expiring">Por Vencer</SelectItem>
                <SelectItem value="expired">Vencidos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results count */}
      <div className="flex items-center justify-between px-2">
        <p className="text-xs sm:text-sm text-muted-foreground">
          Mostrando {filteredClients.length} de {mockClients.length} clientes
        </p>
      </div>

      <Card className="card-hover gradient-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[80px]">Avatar</TableHead>
                  <TableHead className="min-w-[200px]">Cliente</TableHead>
                  <TableHead className="min-w-[200px]">Contacto</TableHead>
                  <TableHead className="min-w-[120px]">Plan</TableHead>
                  <TableHead className="min-w-[100px]">Mensualidad</TableHead>
                  <TableHead className="min-w-[120px]">Vencimiento</TableHead>
                  <TableHead className="min-w-[100px]">Estado</TableHead>
                  <TableHead className="text-right min-w-[80px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="p-0">
                      <Empty
                        icon={Search}
                        title="No se encontraron clientes"
                        description="Intenta ajustar los filtros de búsqueda o agrega un nuevo cliente"
                        action={
                          <Button asChild variant="outline">
                            <Link href="/admin/clients/new">
                              <UserPlus className="h-4 w-4 mr-2" />
                              Agregar Cliente
                            </Link>
                          </Button>
                        }
                      />
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredClients.map((client, index) => (
                    <TableRow
                      key={client.id}
                      className="animate-fade-in hover:bg-accent/50 transition-colors"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <TableCell>
                        <Avatar className="h-10 w-10 border-2 border-primary/20 hover:scale-110 transition-transform duration-300">
                          <AvatarImage src={client.avatar || "/placeholder.svg"} alt={client.name} />
                          <AvatarFallback className="text-xs font-bold bg-gradient-to-br from-primary to-primary/50">
                            {client.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm sm:text-base">{client.name}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">{client.address}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                            <span className="text-muted-foreground truncate">{client.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <Phone className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                            <span className="text-muted-foreground">{client.phone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-xs sm:text-sm">{client.plan}</p>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-sm sm:text-base">${client.monthlyFee}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-xs sm:text-sm">
                          {new Date(client.expirationDate).toLocaleDateString("es-ES")}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`${getClientStatusColor(client.status)} text-xs`}>
                          {getClientStatusLabel(client.status)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="hover:scale-110 transition-transform duration-300"
                        >
                          <Link href={`/admin/clients/${client.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          <div className="sm:hidden p-4 text-center text-xs text-muted-foreground border-t">
            Desliza horizontalmente para ver más →
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
