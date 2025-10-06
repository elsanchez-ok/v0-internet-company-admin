"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"
import { AdminLayout } from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Mail, Phone, MapPin, Calendar, DollarSign, Wifi, Edit } from "lucide-react"
import { mockClients, getClientStatusColor, getClientStatusLabel } from "@/lib/mock-data"

export default function ClientDetailPage() {
  const params = useParams()
  const id = params?.id as string
  const client = mockClients.find((c) => c.id === id)

  if (!client) {
    return (
      <AuthGuard>
        <AdminLayout>
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-2">Cliente no encontrado</h2>
            <p className="text-muted-foreground mb-6">El cliente que buscas no existe en el sistema.</p>
            <Button asChild>
              <Link href="/admin/clients">Volver a Clientes</Link>
            </Button>
          </div>
        </AdminLayout>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <AdminLayout>
        <div className="space-y-6 max-w-4xl">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/admin/clients">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{client.name}</h1>
              <p className="text-muted-foreground">Detalles del cliente</p>
            </div>
            <Badge variant="outline" className={getClientStatusColor(client.status)}>
              {getClientStatusLabel(client.status)}
            </Badge>
            <Button>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
          </div>

          {/* Client Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Información de Contacto</CardTitle>
                <CardDescription>Datos personales del cliente</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Correo Electrónico</p>
                    <p className="text-sm text-muted-foreground">{client.email}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Teléfono</p>
                    <p className="text-sm text-muted-foreground">{client.phone}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Dirección</p>
                    <p className="text-sm text-muted-foreground">{client.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información del Servicio</CardTitle>
                <CardDescription>Detalles del plan contratado</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Wifi className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Plan Contratado</p>
                    <p className="text-sm text-muted-foreground">{client.plan}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Mensualidad</p>
                    <p className="text-sm text-muted-foreground">${client.monthlyFee}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Fecha de Instalación</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(client.installationDate).toLocaleDateString("es-ES")}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Fecha de Vencimiento</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(client.expirationDate).toLocaleDateString("es-ES")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notes */}
          {client.notes && (
            <Card>
              <CardHeader>
                <CardTitle>Notas</CardTitle>
                <CardDescription>Información adicional del cliente</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{client.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Acciones Rápidas</CardTitle>
              <CardDescription>Operaciones comunes para este cliente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">Registrar Pago</Button>
                <Button variant="outline">Renovar Servicio</Button>
                <Button variant="outline">Enviar Notificación</Button>
                <Button variant="outline">Ver Historial</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </AuthGuard>
  )
}
