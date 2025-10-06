"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Users, DollarSign, Wifi, AlertTriangle, TrendingUp, TrendingDown, Activity } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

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
    </div>
  )
}
