"use client"

import { useState, useEffect } from "react"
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
import { useToast } from "@/hooks/use-toast"

// ⚠️ CONFIGURACIÓN - MISMA QUE LAS OTRAS PÁGINAS:
const NOCODB_CONFIG = {
  baseUrl: "https://app.nocodb.com",
  apiKey: "yiDMZ-p7YvztoPLQTeTIh3p15FBITSWPYHe_5lmg",
  projectId: "p5xsjpo507ot933",
  tableId: "m6wsk56ijenx2r0",
}

// Interface para el cliente
interface Client {
  Id: number
  name: string
  email: string
  phone: string
  address: string
  plan: string
  monthly_fee: number
  expiration_date: string
  status: string
  avatar?: string
  notes?: string
  installation_date?: string
}

type ClientStatus = "active" | "expiring" | "expired"
type PaymentMethod = "cash" | "transfer" | "card" | "other"

// Función para obtener un cliente específico de NocoDB
async function getClientFromNocoDB(clientId: string): Promise<Client | null> {
  try {
    // Usar API v2 para obtener un registro específico
    const url = `${NOCODB_CONFIG.baseUrl}/api/v2/tables/${NOCODB_CONFIG.tableId}/records/${clientId}`
    
    console.log('📥 Obteniendo cliente:', url)

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'xc-token': NOCODB_CONFIG.apiKey,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      if (response.status === 404) {
        return null // Cliente no encontrado
      }
      throw new Error(`Error NocoDB: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ Cliente obtenido:', data)
    return data
    
  } catch (error) {
    console.error('💥 Error obteniendo cliente:', error)
    return null
  }
}

// Función para calcular estado basado en fecha de vencimiento
function calculateStatus(expirationDate: string): ClientStatus {
  if (!expirationDate) return "active"
  
  const today = new Date()
  const expiration = new Date(expirationDate)
  
  if (isNaN(expiration.getTime())) return "active"
  
  const daysUntilExpiration = Math.ceil((expiration.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (daysUntilExpiration < 0) return "expired"
  if (daysUntilExpiration <= 3) return "expiring"
  return "active"
}

// Función para obtener color del badge según estado
function getClientStatusColor(status: ClientStatus): string {
  const colors = {
    active: "bg-green-100 text-green-800 border-green-200",
    expiring: "bg-yellow-100 text-yellow-800 border-yellow-200",
    expired: "bg-red-100 text-red-800 border-red-200"
  }
  return colors[status] || colors.active
}

// Función para obtener label del estado
function getClientStatusLabel(status: ClientStatus): string {
  const labels = {
    active: "Activo",
    expiring: "Por Vencer", 
    expired: "Vencido"
  }
  return labels[status] || labels.active
}

// Función para obtener iniciales del nombre
function getInitials(name: string | undefined): string {
  if (!name) return "?"
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2)
}

export default function ClientDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const id = params?.id as string

  const [client, setClient] = useState<Client | null>(null)
  const [loading, setLoading] = useState(true)
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false)
  const [renewDialogOpen, setRenewDialogOpen] = useState(false)
  const [notificationDialogOpen, setNotificationDialogOpen] = useState(false)
  const [paymentData, setPaymentData] = useState({
    amount: "",
    method: "cash" as PaymentMethod,
    reference: "",
    notes: "",
  })
  const [renewMonths, setRenewMonths] = useState("12")
  const [notificationMessage, setNotificationMessage] = useState("")

  // Cargar cliente al montar el componente
  useEffect(() => {
    const loadClient = async () => {
      if (!id) return
      
      try {
        setLoading(true)
        const clientData = await getClientFromNocoDB(id)
        setClient(clientData)
        
        if (clientData) {
          setPaymentData(prev => ({
            ...prev,
            amount: clientData.monthly_fee.toString()
          }))
        }
      } catch (error) {
        console.error('Error cargando cliente:', error)
        setClient(null)
      } finally {
        setLoading(false)
      }
    }

    loadClient()
  }, [id])

  const handleRegisterPayment = () => {
    if (!client) return
    
    toast({
      title: "Pago registrado",
      description: `Pago de $${paymentData.amount} registrado exitosamente para ${client.name}`,
    })
    setPaymentDialogOpen(false)
    setPaymentData({
      amount: client.monthly_fee.toString(),
      method: "cash",
      reference: "",
      notes: "",
    })
  }

  const handleRenewService = () => {
    if (!client) return
    
    toast({
      title: "Servicio renovado",
      description: `Servicio de ${client.name} renovado por ${renewMonths} meses`,
    })
    setRenewDialogOpen(false)
    setRenewMonths("12")
  }

  const handleSendNotification = () => {
    if (!client) return
    
    toast({
      title: "Notificación enviada",
      description: `Notificación enviada exitosamente a ${client.name}`,
    })
    setNotificationDialogOpen(false)
    setNotificationMessage("")
  }

  const handleViewHistory = () => {
    if (!client) return
    router.push(`/admin/history?client=${client.Id}`)
  }

  const handleEdit = () => {
    if (!client) return
    router.push(`/admin/clients/${client.Id}/edit`)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Cargando información del cliente...</p>
        </div>
      </div>
    )
  }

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

  const currentStatus = calculateStatus(client.expiration_date)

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
        <Badge variant="outline" className={getClientStatusColor(currentStatus)}>
          {getClientStatusLabel(currentStatus)}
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
              <AvatarImage 
                src={client.avatar?.startsWith('http') ? client.avatar : undefined} 
                alt={client.name} 
              />
              <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-primary/50">
                {getInitials(client.name)}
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
                  ${client.monthly_fee}/mes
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
                <p className="text-sm text-muted-foreground">${client.monthly_fee}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Fecha de Vencimiento</p>
                <p className="text-sm text-muted-foreground">
                  {client.expiration_date 
                    ? new Date(client.expiration_date).toLocaleDateString("es-ES")
                    : "Sin fecha"
                  }
                </p>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-primary mt-0.5 icon-shine" />
              <div>
                <p className="text-sm font-medium">Días Restantes</p>
                <p className="text-sm text-muted-foreground">
                  {(() => {
                    if (!client.expiration_date) return "Sin fecha"
                    const today = new Date()
                    const expiration = new Date(client.expiration_date)
                    if (isNaN(expiration.getTime())) return "Fecha inválida"
                    
                    const days = Math.ceil((expiration.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
                    return days < 0 ? `Vencido hace ${Math.abs(days)} días` : `${days} días`
                  })()}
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

      {/* Los diálogos se mantienen igual */}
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
                Total: ${(client.monthly_fee * Number.parseInt(renewMonths)).toFixed(2)}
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
