import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Wifi, Tv, Phone, Clock, MapPin, Mail } from "lucide-react"

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/10">
      {/* Header */}
      <header className="border-b glass-card sticky top-0 z-50 animate-fade-in">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 animate-slide-in">
            <div className="h-10 w-10 rounded-lg gradient-animated flex items-center justify-center shine">
              <Wifi className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">ConexiónTotal</h1>
              <p className="text-xs text-muted-foreground">Internet y Cable</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild className="dynamic-shadow hover:scale-105 transition-all duration-300">
              <Link href="/login">Acceso Administrativo</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold text-balance gradient-text animate-bounce-in">
            Conectividad de Alta Velocidad las 24 Horas
          </h2>
          <p
            className="text-lg md:text-xl text-muted-foreground text-pretty animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Proveedor líder de servicios de internet y televisión por cable. Ofrecemos conexiones confiables y soporte
            técnico disponible todo el día.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4 animate-scale-in" style={{ animationDelay: "0.4s" }}>
            <Button size="lg" asChild className="gradient-animated text-white">
              <Link href="#servicios">Nuestros Servicios</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="gradient-border-animated bg-transparent">
              <Link href="#contacto">Contáctanos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="container mx-auto px-4 py-16 bg-gradient-to-b from-transparent to-muted/30">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 gradient-text animate-fade-in">Nuestros Servicios</h3>
          <div className="grid md:grid-cols-3 gap-6 stagger-fade-in">
            <Card className="card-hover gradient-border-animated">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4 pulse-scale">
                  <Wifi className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Internet de Alta Velocidad</CardTitle>
                <CardDescription>Conexiones de fibra óptica con velocidades de hasta 500 Mbps</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Instalación gratuita</li>
                  <li>• Sin límite de datos</li>
                  <li>• Soporte técnico 24/7</li>
                  <li>• Router WiFi incluido</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border-animated">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4 pulse-scale">
                  <Tv className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Televisión por Cable</CardTitle>
                <CardDescription>Más de 200 canales en alta definición</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Canales HD y SD</li>
                  <li>• Contenido deportivo</li>
                  <li>• Películas y series</li>
                  <li>• Programación infantil</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover gradient-border-animated">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4 pulse-scale">
                  <Phone className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Paquetes Combinados</CardTitle>
                <CardDescription>Ahorra con nuestros planes de internet + cable</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Descuentos especiales</li>
                  <li>• Una sola factura</li>
                  <li>• Atención prioritaria</li>
                  <li>• Beneficios exclusivos</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">¿Por Qué Elegirnos?</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Disponibilidad 24/7</h4>
                <p className="text-sm text-muted-foreground">
                  Nuestro equipo técnico está disponible las 24 horas del día, los 7 días de la semana para resolver
                  cualquier inconveniente.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Wifi className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Conexión Estable</h4>
                <p className="text-sm text-muted-foreground">
                  Infraestructura de última generación que garantiza una conexión confiable y sin interrupciones.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Cobertura Amplia</h4>
                <p className="text-sm text-muted-foreground">
                  Servicio disponible en toda la ciudad con planes de expansión constante a nuevas zonas.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Atención Personalizada</h4>
                <p className="text-sm text-muted-foreground">
                  Cada cliente es importante para nosotros. Ofrecemos atención personalizada y soluciones a medida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="container mx-auto px-4 py-16 bg-gradient-to-t from-transparent to-muted/30">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <h3 className="text-3xl font-bold mb-6 gradient-text">Contáctanos</h3>
          <Card className="gradient-border-animated card-hover">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 animate-slide-in">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="text-lg">+1 (555) 123-4567</span>
                </div>
                <div
                  className="flex items-center justify-center gap-3 animate-slide-in"
                  style={{ animationDelay: "0.1s" }}
                >
                  <Mail className="h-5 w-5 text-primary" />
                  <span className="text-lg">contacto@conexiontotal.com</span>
                </div>
                <div
                  className="flex items-center justify-center gap-3 animate-slide-in"
                  style={{ animationDelay: "0.2s" }}
                >
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="text-lg">Av. Principal 123, Ciudad</span>
                </div>
                <div className="pt-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
                  <p className="text-sm text-muted-foreground">Horario de atención: Lunes a Domingo, 24 horas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t glass-card mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg gradient-animated flex items-center justify-center">
                <Wifi className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-semibold">ConexiónTotal</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 ConexiónTotal. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
