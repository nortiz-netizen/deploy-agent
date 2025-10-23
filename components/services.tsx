import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Users, TrendingUp, Shield, Briefcase, LineChart } from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Asesoría Empresarial",
    description:
      "Orientación estratégica para la transformación organizacional, excelencia operativa y crecimiento empresarial sostenible.",
  },
  {
    icon: Users,
    title: "Externalización de Procesos RR.HH.",
    description:
      "Gestión integral de recursos humanos, procesamiento de nóminas y soluciones de optimización de la fuerza laboral.",
  },
  {
    icon: TrendingUp,
    title: "Asesoría Previsional",
    description:
      "Estrategia financiera experta, asesoría previsional y gestión patrimonial a largo plazo para empresas e individuos.",
  },
  {
    icon: Shield,
    title: "Gestión de Riesgos",
    description:
      "Identifique, evalúe y mitigue riesgos empresariales con marcos integrales de cumplimiento y gobernanza.",
  },
  {
    icon: Briefcase,
    title: "Servicios Corporativos",
    description:
      "Soluciones corporativas integrales que incluyen apoyo legal, tributario y administrativo para empresas en crecimiento.",
  },
  {
    icon: LineChart,
    title: "Análisis de Desempeño",
    description:
      "Información basada en datos y seguimiento de KPI para medir el éxito y optimizar el rendimiento empresarial.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Soluciones integrales adaptadas a las necesidades de su empresa, entregadas por profesionales
            experimentados.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <Button variant="link" className="p-0 h-auto text-primary">
                    Más información →
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
