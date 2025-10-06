"use client"

import type React from "react"
import { useState, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Save, Upload, X } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { mockClients } from "@/lib/mock-data"

const plans = [
  { value: "internet-100", label: "Internet 100 Mbps", price: 35.99 },
  { value: "internet-200", label: "Internet 200 Mbps", price: 59.99 },
  { value: "internet-300", label: "Internet 300 Mbps", price: 79.99 },
  { value: "internet-500", label: "Internet 500 Mbps", price: 99.99 },
  { value: "cable-basic", label: "Cable Básico", price: 25.99 },
  { value: "cable-premium", label: "Cable Premium", price: 45.99 },
  { value: "combo-100-basic", label: "Internet 100 Mbps + Cable Básico", price: 45.99 },
  { value: "combo-200-basic", label: "Internet 200 Mbps + Cable Básico", price: 69.99 },
  { value: "combo-300-premium", label: "Internet 300 Mbps + Cable Premium", price: 89.99 },
  { value: "combo-500-premium", label: "Internet 500 Mbps + Cable Premium", price: 119.99 },
]

export default function EditClientPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const id = params?.id as string
  const client = mockClients.find((c) => c.id === id)

  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: client?.name || "",
    email: client?.email || "",
    phone: client?.phone || "",
    address: client?.address || "",
    plan: client?.plan || "",
    notes: client?.notes || "",
    avatar: client?.avatar || "",
  })

  if (!client) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <h2 className="text-2xl font-bold mb-2">Cliente no encontrado</h2>
        <p className="text-muted-foreground mb-6">El cliente que buscas no existe en el sistema.</p>
        <Button asChild className="gradient-animated">
          <Link href="/admin/clients">Volver a Clientes</Link>
        </Button>
      </div>
    )
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setFormData((prev) => ({ ...prev, avatar: result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, avatar: "" }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    console.log("[v0] Actualizando cliente:", { id, ...formData })

    setTimeout(() => {
      toast({
        title: "Cliente actualizado",
        description: `Los datos de ${formData.name} han sido actualizados exitosamente.`,
      })
      router.push(`/admin/clients/${id}`)
    }, 1000)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="hover-lift">
          <Link href={`/admin/clients/${id}`}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold gradient-text">Editar Cliente</h1>
          <p className="text-muted-foreground">Actualiza la información de {client.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <Card className="card-gradient">
            <CardHeader>
              <CardTitle>Foto de Perfil</CardTitle>
              <CardDescription>Imagen del cliente</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <Avatar className="h-32 w-32 border-4 border-primary/20 shadow-glow">
                <AvatarImage src={formData.avatar || "/placeholder.svg"} alt={formData.name} />
                <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-primary to-primary/50">
                  {formData.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                disabled={isLoading}
              />
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                  className="hover-lift"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Cambiar Foto
                </Button>
                {formData.avatar && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleRemoveImage}
                    disabled={isLoading}
                    className="hover-lift text-destructive bg-transparent"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Eliminar
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="card-gradient">
            <CardHeader>
              <CardTitle>Información Personal</CardTitle>
              <CardDescription>Datos básicos del cliente</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Dirección *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="card-gradient">
            <CardHeader>
              <CardTitle>Información del Servicio</CardTitle>
              <CardDescription>Plan y detalles de contratación</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="plan">Plan Contratado *</Label>
                <Select value={formData.plan} onValueChange={(value) => handleChange("plan", value)} required>
                  <SelectTrigger id="plan" disabled={isLoading}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {plans.map((plan) => (
                      <SelectItem key={plan.value} value={plan.label}>
                        {plan.label} - ${plan.price}/mes
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notas (Opcional)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  disabled={isLoading}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="submit" disabled={isLoading} className="flex-1 sm:flex-initial gradient-animated hover-lift">
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? "Guardando..." : "Guardar Cambios"}
            </Button>
            <Button type="button" variant="outline" asChild disabled={isLoading} className="hover-lift bg-transparent">
              <Link href={`/admin/clients/${id}`}>Cancelar</Link>
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
