"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  DollarSign,
  Wifi,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  Clock,
  UserCheck,
  Bell,
  Calendar,
} from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import Button from "@/components/ui/button"

// Mock data for dashboard
const stats = {
  totalClients: 1247,
  activeClients: 1089,
  expiringClients: 98,
  expiredClients: 60,
  monthlyRevenue: 124750,
  pendingPayments: 15,
}

const revenueData = [
  { month: "Ene", revenue: 98000 },
  { month: "Feb", revenue: 105000 },
  { month: "Mar", revenue: 112000 },
  { month: "Abr", revenue: 108000 },
  { month: "May", revenue: 118000 },
  { month: "Jun", revenue: 124750 },
]

const chartConfig = {
  revenue: {
    label: "Ingresos",
    color: "hsl(var(--primary))",
  },
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="animate-slide-in">
        <h1 className="text-3xl font-bold gradient-text">Panel de Control</h1>
        <p className="text-muted-foreground">Resumen general del sistema</p>
      </div>

      {/* Alerts */}
      <div className="grid gap-4 stagger-fade-in">
        <Alert variant="destructive" className="animate-pulse-glow border-2">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Clientes Vencidos</AlertTitle>
          <AlertDescription>
            Hay{" "}
            <Badge variant="destructive" className="mx-1">
              {stats.expiredClients}
            </Badge>{" "}
            clientes con servicios vencidos que requieren atención inmediata.
          </AlertDescription>
        </Alert>

        <Alert className="border-warning bg-warning/10 border-2">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertTitle className="text-warning">Próximos a Vencer</AlertTitle>
          <AlertDescription className="text-warning">
            <Badge variant="outline" className="mx-1 border-warning text-warning">
              {stats.expiringClients}
            </Badge>{" "}
            clientes tienen servicios que vencen en los próximos 7 días.
          </AlertDescription>
        </Alert>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 stagger-fade-in">
        <Card className="card-hover gradient-border-animated">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clientes</CardTitle>
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold gradient-text">{stats.totalClients}</div>
            <p className="text-xs text-muted-foreground">Registrados en el sistema</p>
          </CardContent>
        </Card>

        <Card className="card-hover gradient-border-animated">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Clientes Activos</CardTitle>
            <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center pulse-scale">
              <Wifi className="h-4 w-4 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.activeClients}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {((stats.activeClients / stats.totalClients) * 100).toFixed(1)}% del total
            </p>
          </CardContent>
        </Card>

        <Card className="card-hover gradient-border-animated">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Por Vencer</CardTitle>
            <div className="h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{stats.expiringClients}</div>
            <p className="text-xs text-muted-foreground">Vencen en 7 días</p>
          </CardContent>
        </Card>

        <Card className="card-hover gradient-border-animated">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vencidos</CardTitle>
            <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{stats.expiredClients}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingDown className="h-3 w-3" />
              Requieren atención
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="gradient-border-animated card-hover">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle>Acciones Rápidas</CardTitle>
          </div>
          <CardDescription>Accesos directos a funciones comunes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Button className="w-full gradient-animated text-white" asChild>
              <a href="/admin/clients/new">
                <Users className="h-4 w-4 mr-2" />
                Nuevo Cliente
              </a>
            </Button>
            <Button className="w-full gradient-animated text-white" asChild>
              <a href="/admin/payments">
                <DollarSign className="h-4 w-4 mr-2" />
                Registrar Pago
              </a>
            </Button>
            <Button className="w-full gradient-animated text-white" asChild>
              <a href="/admin/clients">
                <UserCheck className="h-4 w-4 mr-2" />
                Ver Clientes
              </a>
            </Button>
            <Button className="w-full gradient-animated text-white" asChild>
              <a href="/admin/history">
                <Clock className="h-4 w-4 mr-2" />
                Ver Historial
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Revenue Chart */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="md:col-span-2 gradient-border-animated card-hover">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <CardTitle>Ingresos Mensuales</CardTitle>
            </div>
            <CardDescription>Evolución de ingresos en los últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Financial Summary */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="gradient-border-animated card-hover">
          <CardHeader>
            <CardTitle>Ingresos del Mes</CardTitle>
            <CardDescription>Total facturado en el mes actual</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-success to-success/70 flex items-center justify-center shine">
                <DollarSign className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">${stats.monthlyRevenue.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Junio 2025</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-border-animated card-hover">
          <CardHeader>
            <CardTitle>Pagos Pendientes</CardTitle>
            <CardDescription>Facturas por cobrar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-warning to-warning/70 flex items-center justify-center shine">
                <AlertTriangle className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-warning">{stats.pendingPayments}</div>
                <p className="text-sm text-muted-foreground">Requieren seguimiento</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Upcoming Tasks */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="gradient-border-animated card-hover">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <CardTitle>Actividad Reciente</CardTitle>
            </div>
            <CardDescription>Últimas acciones en el sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { action: "Nuevo cliente registrado", time: "Hace 5 min", icon: Users },
                { action: "Pago recibido - $45.99", time: "Hace 15 min", icon: DollarSign },
                { action: "Servicio renovado", time: "Hace 1 hora", icon: Wifi },
                { action: "Cliente actualizado", time: "Hace 2 horas", icon: UserCheck },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.action}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="gradient-border-animated card-hover">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <CardTitle>Tareas Pendientes</CardTitle>
            </div>
            <CardDescription>Acciones que requieren atención</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { task: "Contactar clientes vencidos", count: 60, priority: "high" },
                { task: "Renovaciones próximas", count: 98, priority: "medium" },
                { task: "Pagos pendientes", count: 15, priority: "medium" },
                { task: "Actualizar información", count: 12, priority: "low" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        item.priority === "high"
                          ? "bg-destructive"
                          : item.priority === "medium"
                            ? "bg-warning"
                            : "bg-success"
                      }`}
                    />
                    <p className="text-sm font-medium">{item.task}</p>
                  </div>
                  <Badge variant="outline">{item.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
