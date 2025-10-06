"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  Wifi,
  Edit,
  CreditCard,
  RefreshCw,
  Bell,
  History,
} from "lucide-react"
import { mockClients, getClientStatusColor, getClientStatusLabel, type PaymentMethod } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

export default function ClientDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const id = params?.id as string
  const client = mockClients.find((c) => c.id === id)

  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false)
  const [renewDialogOpen, setRenewDialogOpen] = useState(false)
  const [notificationDialogOpen, setNotificationDialogOpen] = useState(false)
  const [paymentData, setPaymentData] = useState({
    amount: client?.monthlyFee.toString() || "",
    method: "cash" as PaymentMethod,
    reference: "",
    notes: "",
  })
  const [renewMonths, setRenewMonths] = useState("12")
  const [notificationMessage, setNotificationMessage] = useState("")

  if (!client) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Cliente no encontrado</h2>
        <p className="text-muted-foreground mb-6">El cliente que buscas no existe en el sistema.</p>
        <Button asChild>
          <Link href="/admin/clients">Volver a Clientes</Link>
        </Button>
      </div>
    )
  }

  const handleRegisterPayment = () => {
    toast({
      title: "Pago registrado",
      description: `Pago de $${paymentData.amount} registrado exitosamente para ${client.name}`,
    })
    setPaymentDialogOpen(false)
    setPaymentData({
      amount: client.monthlyFee.toString(),
      method: "cash",
      reference: "",
      notes: "",
    })
  }

  const handleRenewService = () => {
    toast({
      title: "Servicio renovado",
      description: `Servicio de ${client.name} renovado por ${renewMonths} meses`,
    })
    setRenewDialogOpen(false)
    setRenewMonths("12")
  }

  const handleSendNotification = () => {
    toast({
      title: "Notificación enviada",
      description: `Notificación enviada exitosamente a ${client.name}`,
    })
    setNotificationDialogOpen(false)
    setNotificationMessage("")
  }

  const handleViewHistory = () => {
    router.push(`/admin/history?client=${client.id}`)
  }

  const handleEdit = () => {
    router.push(`/admin/clients/${client.id}/edit`)
  }

  return (
    <div className="space-y-6 max-w-4xl animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="hover-lift">
          <Link href="/admin/clients">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold gradient-text">{client.name}</h1>
          <p className="text-muted-foreground">Detalles del cliente</p>
        </div>
        <Badge variant="outline" className={getClientStatusColor(client.status)}>
          {getClientStatusLabel(client.status)}
        </Badge>
        <Button onClick={handleEdit} className="hover-lift">
          <Edit className="h-4 w-4 mr-2" />
          Editar
        </Button>
      </div>

      <Card className="card-gradient border-glow">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-primary/20 shadow-glow">
              <AvatarImage src={client.avatar || "/placeholder.svg"} alt={client.name} />
              <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-primary/50">
                {client.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold">{client.name}</h2>
              <p className="text-muted-foreground">{client.email}</p>
              <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                <Badge variant="outline" className="bg-primary/10">
                  {client.plan}
                </Badge>
                <Badge variant="outline" className="bg-success/10">
                  ${client.monthlyFee}/mes
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Client Information */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="card-gradient hover-lift">
          <CardHeader>
            <CardTitle>Información de Contacto</CardTitle>
            <CardDescription>Datos personales del cliente</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Correo Electrónico</p>
                <p className="text-sm text-muted-foreground">{client.email}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Teléfono</p>
                <p className="text-sm text-muted-foreground">{client.phone}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Dirección</p>
                <p className="text-sm text-muted-foreground">{client.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-gradient hover-lift">
          <CardHeader>
            <CardTitle>Información del Servicio</CardTitle>
            <CardDescription>Detalles del plan contratado</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <Wifi className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Plan Contratado</p>
                <p className="text-sm text-muted-foreground">{client.plan}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <DollarSign className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Mensualidad</p>
                <p className="text-sm text-muted-foreground">${client.monthlyFee}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Fecha de Instalación</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(client.installationDate).toLocaleDateString("es-ES")}
                </p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-primary mt-0.5 icon-shine" />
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
        <Card className="card-gradient">
          <CardHeader>
            <CardTitle>Notas</CardTitle>
            <CardDescription>Información adicional del cliente</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{client.notes}</p>
          </CardContent>
        </Card>
      )}

      <Card className="card-gradient border-glow">
        <CardHeader>
          <CardTitle>Acciones Rápidas</CardTitle>
          <CardDescription>Operaciones comunes para este cliente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button variant="outline" onClick={() => setPaymentDialogOpen(true)} className="hover-lift">
              <CreditCard className="h-4 w-4 mr-2" />
              Registrar Pago
            </Button>
            <Button variant="outline" onClick={() => setRenewDialogOpen(true)} className="hover-lift">
              <RefreshCw className="h-4 w-4 mr-2" />
              Renovar Servicio
            </Button>
            <Button variant="outline" onClick={() => setNotificationDialogOpen(true)} className="hover-lift">
              <Bell className="h-4 w-4 mr-2" />
              Enviar Notificación
            </Button>
            <Button variant="outline" onClick={handleViewHistory} className="hover-lift bg-transparent">
              <History className="h-4 w-4 mr-2" />
              Ver Historial
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Pago</DialogTitle>
            <DialogDescription>Registra un nuevo pago para {client.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Monto</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={paymentData.amount}
                onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="method">Método de Pago</Label>
              <Select
                value={paymentData.method}
                onValueChange={(value) => setPaymentData({ ...paymentData, method: value as PaymentMethod })}
              >
                <SelectTrigger id="method">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Efectivo</SelectItem>
                  <SelectItem value="transfer">Transferencia</SelectItem>
                  <SelectItem value="card">Tarjeta</SelectItem>
                  <SelectItem value="other">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reference">Referencia (Opcional)</Label>
              <Input
                id="reference"
                value={paymentData.reference}
                onChange={(e) => setPaymentData({ ...paymentData, reference: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-notes">Notas (Opcional)</Label>
              <Textarea
                id="payment-notes"
                value={paymentData.notes}
                onChange={(e) => setPaymentData({ ...paymentData, notes: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPaymentDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleRegisterPayment}>Registrar Pago</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={renewDialogOpen} onOpenChange={setRenewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Renovar Servicio</DialogTitle>
            <DialogDescription>Renueva el servicio de {client.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="months">Período de Renovación</Label>
              <Select value={renewMonths} onValueChange={setRenewMonths}>
                <SelectTrigger id="months">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 mes</SelectItem>
                  <SelectItem value="3">3 meses</SelectItem>
                  <SelectItem value="6">6 meses</SelectItem>
                  <SelectItem value="12">12 meses</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                El servicio se renovará por {renewMonths} {renewMonths === "1" ? "mes" : "meses"}
              </p>
              <p className="text-lg font-bold mt-2">
                Total: ${(client.monthlyFee * Number.parseInt(renewMonths)).toFixed(2)}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenewDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleRenewService}>Renovar Servicio</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={notificationDialogOpen} onOpenChange={setNotificationDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enviar Notificación</DialogTitle>
            <DialogDescription>Envía una notificación a {client.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="notification-message">Mensaje</Label>
              <Textarea
                id="notification-message"
                placeholder="Escribe tu mensaje aquí..."
                value={notificationMessage}
                onChange={(e) => setNotificationMessage(e.target.value)}
                rows={5}
              />
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                La notificación se enviará a: {client.email} y {client.phone}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNotificationDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSendNotification}>Enviar Notificación</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
