export type ClientStatus = "active" | "expiring" | "expired"
export type PaymentStatus = "pending" | "paid" | "overdue"
export type PaymentMethod = "cash" | "transfer" | "card" | "other"
export type ActionType =
  | "client_created"
  | "client_updated"
  | "client_deleted"
  | "payment_registered"
  | "payment_deleted"
  | "service_renewed"
  | "service_suspended"
  | "service_reactivated"
  | "notification_sent"
  | "login"
  | "logout"

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  address: string
  plan: string
  monthlyFee: number
  installationDate: string
  expirationDate: string
  status: ClientStatus
  notes?: string
  avatar?: string
}

export interface Payment {
  id: string
  clientId: string
  clientName: string
  clientAvatar?: string
  amount: number
  amountPaid?: number
  dueDate: string
  paidDate?: string
  status: PaymentStatus
  method?: PaymentMethod
  reference?: string
  notes?: string
}

export interface ActionHistory {
  id: string
  type: ActionType
  description: string
  user: string
  timestamp: string
  details?: string
}

// Mock client data
export const mockClients: Client[] = [
  {
    id: "1",
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    phone: "+1 555-0101",
    address: "Calle Principal 123, Apto 4B",
    plan: "Internet 100 Mbps + Cable Básico",
    monthlyFee: 45.99,
    installationDate: "2024-01-15",
    expirationDate: "2025-07-15",
    status: "active",
    notes: "Cliente preferencial",
    avatar: "/professional-man-avatar.png",
  },
  {
    id: "2",
    name: "María González",
    email: "maria.gonzalez@email.com",
    phone: "+1 555-0102",
    address: "Av. Libertador 456",
    plan: "Internet 200 Mbps",
    monthlyFee: 59.99,
    installationDate: "2024-03-20",
    expirationDate: "2025-06-18",
    status: "expiring",
    notes: "Renovar antes del 18/06",
    avatar: "/professional-woman-avatar.png",
  },
  {
    id: "3",
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@email.com",
    phone: "+1 555-0103",
    address: "Calle 5ta 789",
    plan: "Internet 300 Mbps + Cable Premium",
    monthlyFee: 89.99,
    installationDate: "2023-11-10",
    expirationDate: "2025-05-28",
    status: "expired",
    notes: "Contactar urgente",
    avatar: "/business-man-avatar.png",
  },
  {
    id: "4",
    name: "Ana Martínez",
    email: "ana.martinez@email.com",
    phone: "+1 555-0104",
    address: "Urbanización Los Pinos, Casa 12",
    plan: "Internet 100 Mbps",
    monthlyFee: 35.99,
    installationDate: "2024-02-01",
    expirationDate: "2025-08-01",
    status: "active",
    avatar: "/young-woman-avatar.png",
  },
  {
    id: "5",
    name: "Luis Fernández",
    email: "luis.fernandez@email.com",
    phone: "+1 555-0105",
    address: "Calle 8va 321",
    plan: "Internet 500 Mbps + Cable Premium",
    monthlyFee: 119.99,
    installationDate: "2024-04-15",
    expirationDate: "2025-06-15",
    status: "expiring",
    notes: "Cliente corporativo",
    avatar: "/executive-man-avatar.png",
  },
  {
    id: "6",
    name: "Patricia Silva",
    email: "patricia.silva@email.com",
    phone: "+1 555-0106",
    address: "Av. Central 654",
    plan: "Internet 200 Mbps + Cable Básico",
    monthlyFee: 69.99,
    installationDate: "2023-12-05",
    expirationDate: "2025-05-20",
    status: "expired",
    avatar: "/mature-woman-avatar.png",
  },
]

// Mock payment data
export const mockPayments: Payment[] = [
  {
    id: "P001",
    clientId: "1",
    clientName: "Juan Pérez",
    clientAvatar: "/professional-man-avatar.png",
    amount: 45.99,
    amountPaid: 45.99,
    dueDate: "2025-06-15",
    paidDate: "2025-06-14",
    status: "paid",
    method: "transfer",
    reference: "TRF-20250614-001",
  },
  {
    id: "P002",
    clientId: "2",
    clientName: "María González",
    clientAvatar: "/professional-woman-avatar.png",
    amount: 59.99,
    dueDate: "2025-06-18",
    status: "pending",
  },
  {
    id: "P003",
    clientId: "3",
    clientName: "Carlos Rodríguez",
    clientAvatar: "/business-man-avatar.png",
    amount: 89.99,
    amountPaid: 40.0,
    dueDate: "2025-05-28",
    status: "overdue",
    notes: "Pago parcial recibido",
  },
  {
    id: "P004",
    clientId: "4",
    clientName: "Ana Martínez",
    clientAvatar: "/young-woman-avatar.png",
    amount: 35.99,
    amountPaid: 35.99,
    dueDate: "2025-06-01",
    paidDate: "2025-06-01",
    status: "paid",
    method: "cash",
  },
  {
    id: "P005",
    clientId: "5",
    clientName: "Luis Fernández",
    clientAvatar: "/executive-man-avatar.png",
    amount: 119.99,
    dueDate: "2025-06-15",
    status: "pending",
  },
  {
    id: "P006",
    clientId: "6",
    clientName: "Patricia Silva",
    clientAvatar: "/mature-woman-avatar.png",
    amount: 69.99,
    amountPaid: 30.0,
    dueDate: "2025-05-20",
    status: "overdue",
    notes: "Pago parcial - Falta $39.99",
  },
]

// Mock action history data
export const mockActionHistory: ActionHistory[] = [
  {
    id: "A001",
    type: "login",
    description: "Inicio de sesión en el sistema",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T09:15:00",
  },
  {
    id: "A002",
    type: "client_created",
    description: "Nuevo cliente registrado: Juan Pérez",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T09:30:00",
    details: "Plan: Internet 100 Mbps + Cable Básico - $45.99/mes",
  },
  {
    id: "A003",
    type: "payment_registered",
    description: "Pago registrado para Juan Pérez",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T10:15:00",
    details: "Monto: $45.99 - Método: Transferencia - Ref: TRF-20250614-001",
  },
  {
    id: "A004",
    type: "client_updated",
    description: "Información actualizada: María González",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T11:00:00",
    details: "Cambio de dirección y teléfono",
  },
  {
    id: "A005",
    type: "service_renewed",
    description: "Servicio renovado: Ana Martínez",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T11:45:00",
    details: "Renovación por 12 meses - Nueva fecha de vencimiento: 01/08/2026",
  },
  {
    id: "A006",
    type: "payment_registered",
    description: "Pago registrado para Ana Martínez",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T12:00:00",
    details: "Monto: $35.99 - Método: Efectivo",
  },
  {
    id: "A007",
    type: "service_suspended",
    description: "Servicio suspendido: Carlos Rodríguez",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T14:30:00",
    details: "Motivo: Falta de pago - Servicio vencido desde 28/05/2025",
  },
  {
    id: "A008",
    type: "client_created",
    description: "Nuevo cliente registrado: Luis Fernández",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T15:00:00",
    details: "Plan: Internet 500 Mbps + Cable Premium - $119.99/mes",
  },
  {
    id: "A009",
    type: "logout",
    description: "Cierre de sesión del sistema",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-10T17:00:00",
  },
  {
    id: "A010",
    type: "login",
    description: "Inicio de sesión en el sistema",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-11T08:00:00",
  },
  {
    id: "A011",
    type: "client_updated",
    description: "Información actualizada: Patricia Silva",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-11T09:30:00",
    details: "Actualización de email de contacto",
  },
  {
    id: "A012",
    type: "notification_sent",
    description: "Notificación enviada a María González",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-11T10:15:00",
    details: "Recordatorio de renovación próxima",
  },
  {
    id: "A013",
    type: "service_reactivated",
    description: "Servicio reactivado: Carlos Rodríguez",
    user: "admin@conexiontotal.com",
    timestamp: "2025-06-11T11:00:00",
    details: "Pago recibido - Servicio restaurado",
  },
]

export function getClientStatusColor(status: ClientStatus): string {
  switch (status) {
    case "active":
      return "text-success bg-success/10 border-success/20"
    case "expiring":
      return "text-warning bg-warning/10 border-warning/20"
    case "expired":
      return "text-destructive bg-destructive/10 border-destructive/20"
  }
}

export function getClientStatusLabel(status: ClientStatus): string {
  switch (status) {
    case "active":
      return "Activo"
    case "expiring":
      return "Por Vencer"
    case "expired":
      return "Vencido"
  }
}

export function getPaymentStatusColor(status: PaymentStatus): string {
  switch (status) {
    case "paid":
      return "text-success bg-success/10 border-success/20"
    case "pending":
      return "text-warning bg-warning/10 border-warning/20"
    case "overdue":
      return "text-destructive bg-destructive/10 border-destructive/20"
  }
}

export function getPaymentStatusLabel(status: PaymentStatus): string {
  switch (status) {
    case "paid":
      return "Pagado"
    case "pending":
      return "Pendiente"
    case "overdue":
      return "Vencido"
  }
}

export function getPaymentMethodLabel(method: PaymentMethod): string {
  switch (method) {
    case "cash":
      return "Efectivo"
    case "transfer":
      return "Transferencia"
    case "card":
      return "Tarjeta"
    case "other":
      return "Otro"
  }
}

export function getActionTypeColor(type: ActionType): string {
  switch (type) {
    case "client_created":
      return "text-success bg-success/10 border-success/20"
    case "client_updated":
      return "text-primary bg-primary/10 border-primary/20"
    case "client_deleted":
      return "text-destructive bg-destructive/10 border-destructive/20"
    case "payment_registered":
      return "text-success bg-success/10 border-success/20"
    case "payment_deleted":
      return "text-destructive bg-destructive/10 border-destructive/20"
    case "service_renewed":
      return "text-success bg-success/10 border-success/20"
    case "service_suspended":
      return "text-destructive bg-destructive/10 border-destructive/20"
    case "service_reactivated":
      return "text-success bg-success/10 border-success/20"
    case "notification_sent":
      return "text-primary bg-primary/10 border-primary/20"
    case "login":
      return "text-muted-foreground bg-muted border-border"
    case "logout":
      return "text-muted-foreground bg-muted border-border"
  }
}

export function getActionTypeLabel(type: ActionType): string {
  switch (type) {
    case "client_created":
      return "Cliente Creado"
    case "client_updated":
      return "Cliente Actualizado"
    case "client_deleted":
      return "Cliente Eliminado"
    case "payment_registered":
      return "Pago Registrado"
    case "payment_deleted":
      return "Pago Eliminado"
    case "service_renewed":
      return "Servicio Renovado"
    case "service_suspended":
      return "Servicio Suspendido"
    case "service_reactivated":
      return "Servicio Reactivado"
    case "notification_sent":
      return "Notificación Enviada"
    case "login":
      return "Inicio de Sesión"
    case "logout":
      return "Cierre de Sesión"
  }
}
