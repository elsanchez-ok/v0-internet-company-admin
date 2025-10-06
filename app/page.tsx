import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Wifi,
  Tv,
  Phone,
  Clock,
  MapPin,
  Mail,
  Zap,
  Shield,
  Headphones,
  TrendingUp,
  Star,
  CheckCircle2,
  Users,
  Award,
  Send,
  Globe,
  Smartphone,
  Laptop,
  Home,
  Building2,
  ArrowRight,
} from "lucide-react"

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/10">
      {/* Header */}
      <header className="border-b glass-card sticky top-0 z-50 animate-fade-in">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 animate-slide-in">
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg gradient-animated flex items-center justify-center shine">
              <Wifi className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-base sm:text-xl font-bold gradient-text">ConexiónTotal</h1>
              <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">Internet y Cable</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              className="dynamic-shadow hover:scale-105 transition-all duration-300 text-xs sm:text-sm"
            >
              <Link href="/login">
                <span className="hidden sm:inline">Acceso Administrativo</span>
                <span className="sm:hidden">Admin</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 animate-fade-in-up">
          <Badge className="gradient-animated text-white px-4 py-1 text-xs sm:text-sm animate-bounce-in">
            🚀 Servicio Premium 24/7
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-balance gradient-text animate-bounce-in leading-tight">
            Conectividad de Alta Velocidad las 24 Horas
          </h2>
          <p
            className="text-base sm:text-lg md:text-xl text-muted-foreground text-pretty animate-fade-in px-4"
            style={{ animationDelay: "0.2s" }}
          >
            Proveedor líder de servicios de internet y televisión por cable. Ofrecemos conexiones confiables y soporte
            técnico disponible todo el día.
          </p>
          <div
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center pt-4 animate-scale-in px-4"
            style={{ animationDelay: "0.4s" }}
          >
            <Button size="lg" asChild className="gradient-animated text-white w-full sm:w-auto">
              <Link href="#servicios">Nuestros Servicios</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="gradient-border-animated bg-transparent w-full sm:w-auto"
            >
              <Link href="#planes">Ver Planes</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 stagger-fade-in">
            {[
              { icon: Users, value: "15K+", label: "Clientes Activos" },
              { icon: Zap, value: "500", label: "Mbps Velocidad" },
              { icon: Clock, value: "24/7", label: "Soporte Técnico" },
              { icon: Award, value: "98%", label: "Satisfacción" },
            ].map((stat, index) => (
              <Card key={index} className="card-hover gradient-border text-center">
                <CardContent className="pt-6">
                  <stat.icon className="h-8 w-8 sm:h-12 sm:w-12 mx-auto mb-2 sm:mb-4 text-primary animate-pulse-scale" />
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="servicios"
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-gradient-to-b from-transparent to-muted/30"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2 sm:mb-4">
              Nuestros Servicios
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
              Soluciones completas de conectividad para tu hogar o negocio
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 stagger-fade-in">
            <Card className="card-hover gradient-border-animated">
              <CardHeader>
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg gradient-primary flex items-center justify-center mb-3 sm:mb-4 pulse-scale">
                  <Wifi className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Internet de Alta Velocidad</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Conexiones de fibra óptica con velocidades de hasta 500 Mbps
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Instalación gratuita
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Sin límite de datos
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Soporte técnico 24/7
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Router WiFi incluido
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border-animated">
              <CardHeader>
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg gradient-primary flex items-center justify-center mb-3 sm:mb-4 pulse-scale">
                  <Tv className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Televisión por Cable</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Más de 200 canales en alta definición</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Canales HD y SD
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Contenido deportivo
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Películas y series
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Programación infantil
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border-animated sm:col-span-2 lg:col-span-1">
              <CardHeader>
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg gradient-primary flex items-center justify-center mb-3 sm:mb-4 pulse-scale">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg sm:text-xl">Paquetes Combinados</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Ahorra con nuestros planes de internet + cable
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Descuentos especiales
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Una sola factura
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Atención prioritaria
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Beneficios exclusivos
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2 sm:mb-4">Cobertura Total</h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
              Llevamos internet de alta velocidad a hogares y empresas en toda la región
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 stagger-fade-in">
            {[
              { icon: Home, title: "Residencial", desc: "Planes perfectos para tu hogar" },
              { icon: Building2, title: "Empresarial", desc: "Soluciones para tu negocio" },
              { icon: Smartphone, title: "Móvil", desc: "Gestiona tu servicio desde tu celular" },
              { icon: Laptop, title: "Remoto", desc: "Ideal para trabajo desde casa" },
              { icon: Globe, title: "Cobertura Amplia", desc: "Disponible en toda la ciudad" },
              { icon: Zap, title: "Instalación Rápida", desc: "En 24-48 horas" },
            ].map((item, index) => (
              <Card key={index} className="card-hover gradient-border text-center">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 pulse-scale">
                    <item.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground" />
                  </div>
                  <h4 className="font-semibold text-base sm:text-lg mb-2">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="planes" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2 sm:mb-4">Planes y Precios</h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
              Elige el plan perfecto para tus necesidades
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 stagger-fade-in">
            {/* Plan Básico */}
            <Card className="card-hover gradient-border relative">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl">Básico</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Perfecto para uso personal</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl sm:text-4xl font-bold gradient-text">$29</span>
                  <span className="text-sm text-muted-foreground">/mes</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> 100 Mbps de velocidad
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> 50 canales HD
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Router WiFi gratis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Soporte 24/7
                  </li>
                </ul>
                <Button className="w-full gradient-border-animated bg-transparent hover:bg-accent" variant="outline">
                  Contratar Plan
                </Button>
              </CardContent>
            </Card>

            {/* Plan Premium - Destacado */}
            <Card className="card-hover gradient-border-animated relative border-2 border-primary shadow-2xl scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="gradient-animated text-white px-3 py-1 text-xs">MÁS POPULAR</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl">Premium</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Ideal para familias</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl sm:text-4xl font-bold gradient-text">$49</span>
                  <span className="text-sm text-muted-foreground">/mes</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> 300 Mbps de velocidad
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> 150 canales HD
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Router WiFi 6 gratis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Soporte prioritario
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Netflix incluido
                  </li>
                </ul>
                <Button className="w-full gradient-animated text-white">Contratar Plan</Button>
              </CardContent>
            </Card>

            {/* Plan Empresarial */}
            <Card className="card-hover gradient-border sm:col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl">Empresarial</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Para negocios y oficinas</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl sm:text-4xl font-bold gradient-text">$99</span>
                  <span className="text-sm text-muted-foreground">/mes</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> 500 Mbps de velocidad
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> 200+ canales HD
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> IP estática incluida
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> Soporte dedicado
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> SLA garantizado
                  </li>
                </ul>
                <Button className="w-full gradient-border-animated bg-transparent hover:bg-accent" variant="outline">
                  Contactar Ventas
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2 sm:mb-4">
              Lo Que Dicen Nuestros Clientes
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
              Miles de clientes satisfechos confían en nosotros
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 stagger-fade-in">
            <Card className="card-hover gradient-border">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                  "Excelente servicio, la velocidad es increíble y nunca he tenido problemas. El soporte técnico es muy
                  rápido."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full gradient-animated flex items-center justify-center text-xs sm:text-sm font-bold text-white">
                    MR
                  </div>
                  <div>
                    <p className="font-semibold text-xs sm:text-sm">María Rodríguez</p>
                    <p className="text-xs text-muted-foreground">Cliente desde 2023</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                  "La mejor decisión que tomé. Internet rápido y estable, perfecto para trabajar desde casa."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full gradient-animated flex items-center justify-center text-xs sm:text-sm font-bold text-white">
                    CG
                  </div>
                  <div>
                    <p className="font-semibold text-xs sm:text-sm">Carlos García</p>
                    <p className="text-xs text-muted-foreground">Cliente desde 2022</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border sm:col-span-2 lg:col-span-1">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                  "Servicio impecable. Los técnicos son profesionales y el precio es muy competitivo."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full gradient-animated flex items-center justify-center text-xs sm:text-sm font-bold text-white">
                    AL
                  </div>
                  <div>
                    <p className="font-semibold text-xs sm:text-sm">Ana López</p>
                    <p className="text-xs text-muted-foreground">Cliente desde 2024</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 gradient-text animate-fade-in">
            ¿Por Qué Elegirnos?
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 stagger-fade-in">
            <div className="flex gap-3 sm:gap-4 card-hover p-4 rounded-lg">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 pulse-scale">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-sm sm:text-base">Disponibilidad 24/7</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Nuestro equipo técnico está disponible las 24 horas del día, los 7 días de la semana para resolver
                  cualquier inconveniente.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4 card-hover p-4 rounded-lg">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 pulse-scale">
                <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-sm sm:text-base">Conexión Segura</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Infraestructura de última generación con protección avanzada y encriptación de datos.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4 card-hover p-4 rounded-lg">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 pulse-scale">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-sm sm:text-base">Velocidad Garantizada</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Garantizamos la velocidad contratada con tecnología de fibra óptica de última generación.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4 card-hover p-4 rounded-lg">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 pulse-scale">
                <Headphones className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-sm sm:text-base">Atención Personalizada</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Cada cliente es importante para nosotros. Ofrecemos atención personalizada y soluciones a medida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-gradient-to-t from-muted/30 to-transparent">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2 sm:mb-4">
              Preguntas Frecuentes
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground px-4">Respuestas a las dudas más comunes</p>
          </div>
          <div className="space-y-4 stagger-fade-in">
            <Card className="card-hover gradient-border">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">¿Cuánto tarda la instalación?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  La instalación se realiza en 24-48 horas después de contratar el servicio. Nuestros técnicos coordinan
                  contigo el mejor horario.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">¿Hay permanencia mínima?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  No requerimos permanencia mínima. Puedes cancelar el servicio cuando lo desees sin penalizaciones.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">¿Qué incluye el soporte técnico?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Soporte 24/7 por teléfono, chat y correo. Incluye asistencia remota y visitas técnicas sin costo
                  adicional.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">¿Puedo cambiar de plan?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Sí, puedes cambiar de plan en cualquier momento. Los cambios se aplican en el siguiente ciclo de
                  facturación.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="contacto" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-fade-in">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2 sm:mb-4">Contáctanos</h3>
            <p className="text-sm sm:text-base text-muted-foreground px-4">
              Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos pronto.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Contact Form */}
            <Card className="gradient-border-animated card-hover">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl">Envíanos un Mensaje</CardTitle>
                <CardDescription>Completa el formulario y nos pondremos en contacto contigo</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nombre Completo</label>
                    <Input placeholder="Tu nombre" className="w-full" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input type="email" placeholder="tu@email.com" className="w-full" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Teléfono</label>
                    <Input type="tel" placeholder="+1 (555) 123-4567" className="w-full" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Mensaje</label>
                    <Textarea placeholder="Cuéntanos cómo podemos ayudarte..." className="min-h-[120px] w-full" />
                  </div>
                  <Button className="w-full gradient-animated text-white" size="lg">
                    <Send className="h-4 w-4 mr-2" />
                    Enviar Mensaje
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="gradient-border card-hover">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-accent/50 transition-all duration-300 card-hover">
                      <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Teléfono</h4>
                        <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                        <p className="text-xs text-muted-foreground mt-1">Lun - Dom, 24 horas</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-accent/50 transition-all duration-300 card-hover">
                      <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Email</h4>
                        <p className="text-sm text-muted-foreground break-all">contacto@conexiontotal.com</p>
                        <p className="text-xs text-muted-foreground mt-1">Respuesta en 24 horas</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-accent/50 transition-all duration-300 card-hover">
                      <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Oficina</h4>
                        <p className="text-sm text-muted-foreground">Av. Principal 123, Ciudad</p>
                        <p className="text-xs text-muted-foreground mt-1">Lun - Vie, 9:00 - 18:00</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="gradient-border-animated card-hover">
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Suscríbete a Nuestro Newsletter</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">
                    Recibe ofertas exclusivas y novedades
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input placeholder="tu@email.com" className="flex-1" />
                    <Button className="gradient-animated text-white w-full sm:w-auto">
                      <Send className="h-4 w-4 mr-2" />
                      Suscribirse
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Card className="max-w-4xl mx-auto gradient-border-animated card-hover animate-fade-in">
          <CardContent className="p-6 sm:p-8 md:p-12 text-center">
            <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-full gradient-animated flex items-center justify-center mx-auto mb-4 sm:mb-6 pulse-glow">
              <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-3 sm:mb-4">
              ¿Listo para la Mejor Conexión?
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Únete a miles de clientes satisfechos y disfruta de internet de alta velocidad con el mejor soporte
              técnico del mercado.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button size="lg" asChild className="gradient-animated text-white w-full sm:w-auto">
                <Link href="#contacto">
                  Contáctanos Ahora
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="gradient-border-animated bg-transparent w-full sm:w-auto"
              >
                <Link href="/login">Acceso Administrativo</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t glass-card mt-8 sm:mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg gradient-animated flex items-center justify-center">
                  <Wifi className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-semibold text-base sm:text-lg">ConexiónTotal</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Tu proveedor de confianza para internet y cable de alta velocidad.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link href="#servicios" className="hover:text-primary transition-colors">
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link href="#planes" className="hover:text-primary transition-colors">
                    Planes
                  </Link>
                </li>
                <li>
                  <Link href="#contacto" className="hover:text-primary transition-colors">
                    Contacto
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-primary transition-colors">
                    Admin
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Servicios</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>Internet Fibra Óptica</li>
                <li>Televisión por Cable</li>
                <li>Paquetes Combinados</li>
                <li>Soporte Técnico 24/7</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Contacto</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>+1 (555) 123-4567</li>
                <li className="break-all">contacto@conexiontotal.com</li>
                <li>Av. Principal 123, Ciudad</li>
                <li>Lun - Dom, 24 horas</li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
              © 2025 ConexiónTotal. Todos los derechos reservados.
            </p>
            <div className="flex gap-4 text-xs sm:text-sm text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacidad
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Términos
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
