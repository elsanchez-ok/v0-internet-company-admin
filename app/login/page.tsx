"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wifi, AlertCircle, Mail, Lock, ArrowRight, Sparkles } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { login, isAuthenticated } from "@/lib/auth"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    console.log("[v0] LoginPage: Component mounted")

    if (isAuthenticated()) {
      console.log("[v0] LoginPage: Already authenticated, redirecting to admin")
      router.replace("/admin")
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)
    console.log("[v0] LoginPage: Login attempt with email:", email)

    try {
      // Simulate authentication
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (email === "admin@conexiontotal.com" && password === "admin123") {
        console.log("[v0] LoginPage: Credentials valid, logging in")
        login(email)
        console.log("[v0] LoginPage: Login complete, redirecting to admin")
        window.location.href = "/admin"
      } else {
        console.log("[v0] LoginPage: Invalid credentials")
        setError("Credenciales incorrectas. Por favor, intenta de nuevo.")
        setIsLoading(false)
      }
    } catch (err) {
      console.log("[v0] LoginPage: Login error:", err)
      setError("Error al iniciar sesión. Por favor, intenta de nuevo.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen gradient-primary-radial flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-4 right-4 z-50 animate-fade-in">
        <ThemeToggle />
      </div>

      {/* Background animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse-scale"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse-scale"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-pulse-scale"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="w-full max-w-md space-y-6 relative z-10 animate-fade-in-up">
        {/* Logo and title */}
        <div className="text-center space-y-4 animate-bounce-in">
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 gradient-animated rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative h-20 w-20 rounded-2xl gradient-animated flex items-center justify-center shine pulse-glow">
                <Wifi className="h-12 w-12 text-primary-foreground animate-float" />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold gradient-text animate-shimmer">ConexiónTotal</h1>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <p className="text-sm">Panel de Administración Profesional</p>
              <Sparkles className="h-4 w-4 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Login card */}
        <Card
          className="glass-card gradient-border-animated card-hover animate-scale-in shadow-2xl"
          style={{ animationDelay: "0.2s" }}
        >
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl gradient-text">Iniciar Sesión</CardTitle>
            <CardDescription className="text-base">Ingresa tus credenciales para acceder al sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <Alert variant="destructive" className="animate-shake border-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2 animate-slide-in-left" style={{ animationDelay: "0.3s" }}>
                <Label htmlFor="email" className="text-sm font-semibold flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  Correo Electrónico
                </Label>
                <div className="relative group">
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@conexiontotal.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    autoComplete="email"
                    className="pl-10 h-12 text-base transition-all duration-300 focus:scale-[1.02] focus:shadow-lg border-2 hover:border-primary/50"
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
              </div>

              <div className="space-y-2 animate-slide-in-right" style={{ animationDelay: "0.4s" }}>
                <Label htmlFor="password" className="text-sm font-semibold flex items-center gap-2">
                  <Lock className="h-4 w-4 text-primary" />
                  Contraseña
                </Label>
                <div className="relative group">
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                    autoComplete="current-password"
                    className="pl-10 h-12 text-base transition-all duration-300 focus:scale-[1.02] focus:shadow-lg border-2 hover:border-primary/50"
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold gradient-animated hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group animate-scale-in"
                style={{ animationDelay: "0.5s" }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Iniciando sesión...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Iniciar Sesión
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </form>

            <div
              className="mt-6 p-4 rounded-lg glass-card gradient-border animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                Credenciales de demostración:
              </p>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-mono bg-muted/50 px-2 py-1 rounded">
                  📧 Email: admin@conexiontotal.com
                </p>
                <p className="text-xs text-muted-foreground font-mono bg-muted/50 px-2 py-1 rounded">
                  🔒 Contraseña: admin123
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center animate-fade-in" style={{ animationDelay: "0.7s" }}>
          <Button variant="ghost" asChild className="hover:scale-105 transition-transform">
            <Link href="/" className="flex items-center gap-2">
              ← Volver al inicio
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
