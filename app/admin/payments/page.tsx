"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Edit,
  Download,
  Filter,
  Calendar,
  CreditCard,
} from "lucide-react"
import {
  mockPayments,
  getPaymentStatusColor,
  getPaymentStatusLabel,
  getPaymentMethodLabel,
  type PaymentStatus,
  type PaymentMethod,
} from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

export default function PaymentsPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "all">("all")
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash")
  const [paymentAmount, setPaymentAmount] = useState("")
  const [reference, setReference] = useState("")
  const [notes, setNotes] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)

  const filteredPayments = mockPayments.filter((payment) => {
    const matchesSearch =
      payment.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || payment.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const stats = {
    total: mockPayments.length,
    paid: mockPayments.filter((p) => p.status === "paid").length,
    pending: mockPayments.filter((p) => p.status === "pending").length,
    overdue: mockPayments.filter((p) => p.status === "overdue").length,
    totalAmount: mockPayments.reduce((sum, p) => sum + p.amount, 0),
    paidAmount: mockPayments.filter((p) => p.status === "paid").reduce((sum, p) => sum + (p.amountPaid || p.amount), 0),
    partialPayments: mockPayments.filter((p) => p.amountPaid && p.amountPaid < p.amount).length,
  }

  const handleRegisterPayment = () => {
    const payment = mockPayments.find((p) => p.id === selectedPayment)
    if (!payment) return

    const amount = Number.parseFloat(paymentAmount) || payment.amount
    const remaining = payment.amount - (payment.amountPaid || 0)

    if (amount > remaining) {
      toast({
        title: "Error",
        description: `El monto excede el saldo pendiente de $${remaining.toFixed(2)}`,
        variant: "destructive",
      })
      return
    }

    toast({
      title: amount >= remaining ? "Pago completado" : "Pago parcial registrado",
      description: `Se ha registrado un pago de $${amount.toFixed(2)}. ${amount < remaining ? `Saldo pendiente: $${(remaining - amount).toFixed(2)}` : ""}`,
    })

    setIsDialogOpen(false)
    setSelectedPayment(null)
    setPaymentMethod("cash")
    setPaymentAmount("")
    setReference("")
    setNotes("")
    setIsEditMode(false)
  }

  const openPaymentDialog = (paymentId: string, editMode = false) => {
    const payment = mockPayments.find((p) => p.id === paymentId)
    if (!payment) return

    setSelectedPayment(paymentId)
    setIsEditMode(editMode)

    if (editMode && payment.method) {
      setPaymentMethod(payment.method)
      setPaymentAmount(payment.amountPaid?.toString() || "")
      setReference(payment.reference || "")
      setNotes(payment.notes || "")
    } else {
      const remaining = payment.amount - (payment.amountPaid || 0)
      setPaymentAmount(remaining.toString())
    }

    setIsDialogOpen(true)
  }

  const exportPayments = () => {
    toast({
      title: "Exportando pagos",
      description: "Se está generando el archivo de exportación...",
    })
  }

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">Gestión de Pagos</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Administra los pagos de todos los clientes</p>
        </div>
        <Button onClick={exportPayments} className="w-full sm:w-auto gradient-animated text-white">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-5 stagger-fade-in">
        <Card className="card-hover gradient-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Total Pagos</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Registrados</p>
          </CardContent>
        </Card>

        <Card className="card-hover gradient-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Pagados</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold text-success">{stats.paid}</div>
            <p className="text-xs text-muted-foreground">${stats.paidAmount.toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card className="card-hover gradient-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Pendientes</CardTitle>
            <AlertCircle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold text-warning">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Por cobrar</p>
          </CardContent>
        </Card>

        <Card className="card-hover gradient-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Vencidos</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold text-destructive">{stats.overdue}</div>
            <p className="text-xs text-muted-foreground">Atención</p>
          </CardContent>
        </Card>

        <Card className="card-hover gradient-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Parciales</CardTitle>
            <CreditCard className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold text-primary">{stats.partialPayments}</div>
            <p className="text-xs text-muted-foreground">Incompletos</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="card-hover gradient-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg sm:text-xl">Filtros</CardTitle>
          </div>
          <CardDescription className="text-xs sm:text-sm">
            Busca y filtra pagos por diferentes criterios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por cliente o ID de pago..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as PaymentStatus | "all")}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="paid">Pagados</SelectItem>
                <SelectItem value="pending">Pendientes</SelectItem>
                <SelectItem value="overdue">Vencidos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results count */}
      <div className="flex items-center justify-between px-2">
        <p className="text-xs sm:text-sm text-muted-foreground">
          Mostrando {filteredPayments.length} de {mockPayments.length} pagos
        </p>
      </div>

      {/* Payments Table */}
      <Card className="card-hover gradient-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[80px]">Cliente</TableHead>
                  <TableHead className="min-w-[100px]">ID</TableHead>
                  <TableHead className="min-w-[120px]">Monto</TableHead>
                  <TableHead className="min-w-[150px]">Progreso</TableHead>
                  <TableHead className="min-w-[120px]">Vencimiento</TableHead>
                  <TableHead className="min-w-[120px]">Fecha Pago</TableHead>
                  <TableHead className="min-w-[100px]">Método</TableHead>
                  <TableHead className="min-w-[100px]">Estado</TableHead>
                  <TableHead className="text-right min-w-[150px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                      No se encontraron pagos
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPayments.map((payment, index) => {
                    const amountPaid = payment.amountPaid || 0
                    const progress = (amountPaid / payment.amount) * 100
                    const remaining = payment.amount - amountPaid

                    return (
                      <TableRow
                        key={payment.id}
                        className="animate-fade-in hover:bg-accent/50 transition-colors"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8 border-2 border-primary/20">
                              <AvatarImage src={payment.clientAvatar || "/placeholder.svg"} alt={payment.clientName} />
                              <AvatarFallback className="text-xs">
                                {payment.clientName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-sm hidden lg:inline">{payment.clientName}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-xs sm:text-sm">{payment.id}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm sm:text-base">${payment.amount.toFixed(2)}</p>
                            {amountPaid > 0 && amountPaid < payment.amount && (
                              <p className="text-xs text-muted-foreground">Pagado: ${amountPaid.toFixed(2)}</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Progress value={progress} className="h-2" />
                            <p className="text-xs text-muted-foreground">
                              {progress.toFixed(0)}% {remaining > 0 && `(Falta: $${remaining.toFixed(2)})`}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-xs sm:text-sm">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            {new Date(payment.dueDate).toLocaleDateString("es-ES")}
                          </div>
                        </TableCell>
                        <TableCell>
                          {payment.paidDate ? (
                            <p className="text-xs sm:text-sm">
                              {new Date(payment.paidDate).toLocaleDateString("es-ES")}
                            </p>
                          ) : (
                            <p className="text-xs sm:text-sm text-muted-foreground">-</p>
                          )}
                        </TableCell>
                        <TableCell>
                          {payment.method ? (
                            <p className="text-xs sm:text-sm">{getPaymentMethodLabel(payment.method)}</p>
                          ) : (
                            <p className="text-xs sm:text-sm text-muted-foreground">-</p>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`${getPaymentStatusColor(payment.status)} text-xs`}>
                            {getPaymentStatusLabel(payment.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            {payment.status === "paid" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => openPaymentDialog(payment.id, true)}
                                className="hover:scale-110 transition-transform"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            )}
                            {payment.status !== "paid" && (
                              <Dialog
                                open={isDialogOpen && selectedPayment === payment.id}
                                onOpenChange={setIsDialogOpen}
                              >
                                <DialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => openPaymentDialog(payment.id, false)}
                                    className="gradient-animated text-white border-0"
                                  >
                                    <DollarSign className="h-4 w-4 mr-1" />
                                    Pagar
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-md">
                                  <DialogHeader>
                                    <DialogTitle>{isEditMode ? "Editar Pago" : "Registrar Pago"}</DialogTitle>
                                    <DialogDescription>
                                      {isEditMode
                                        ? `Edita el pago de ${payment.clientName}`
                                        : `Registra el pago de ${payment.clientName}`}
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4 py-4">
                                    <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Monto total:</span>
                                        <span className="font-bold">${payment.amount.toFixed(2)}</span>
                                      </div>
                                      {amountPaid > 0 && (
                                        <>
                                          <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Ya pagado:</span>
                                            <span className="text-success font-medium">${amountPaid.toFixed(2)}</span>
                                          </div>
                                          <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Saldo pendiente:</span>
                                            <span className="text-warning font-bold">${remaining.toFixed(2)}</span>
                                          </div>
                                        </>
                                      )}
                                    </div>

                                    <div className="space-y-2">
                                      <Label htmlFor="amount">Monto a Pagar</Label>
                                      <Input
                                        id="amount"
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={paymentAmount}
                                        onChange={(e) => setPaymentAmount(e.target.value)}
                                      />
                                      <p className="text-xs text-muted-foreground">
                                        Puedes registrar un pago parcial si el cliente no paga el monto completo
                                      </p>
                                    </div>

                                    <div className="space-y-2">
                                      <Label htmlFor="method">Método de Pago</Label>
                                      <Select
                                        value={paymentMethod}
                                        onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}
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
                                        placeholder="Número de referencia o transacción"
                                        value={reference}
                                        onChange={(e) => setReference(e.target.value)}
                                      />
                                    </div>

                                    <div className="space-y-2">
                                      <Label htmlFor="notes">Notas (Opcional)</Label>
                                      <Textarea
                                        id="notes"
                                        placeholder="Información adicional sobre el pago..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        rows={3}
                                      />
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                                      Cancelar
                                    </Button>
                                    <Button onClick={handleRegisterPayment} className="gradient-animated text-white">
                                      {isEditMode ? "Guardar Cambios" : "Confirmar Pago"}
                                    </Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })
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
