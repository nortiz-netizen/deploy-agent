import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            ¿Listo para Transformar su Empresa?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 text-pretty">
            Programe una consulta con nuestros expertos para discutir cómo podemos ayudarle a alcanzar sus objetivos
            estratégicos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Ingrese su correo electrónico"
              className="bg-primary-foreground text-foreground border-0"
            />
            <Button size="lg" variant="secondary" className="whitespace-nowrap">
              Comenzar
            </Button>
          </div>

          <p className="text-sm text-primary-foreground/70 mt-4">O llámenos al +56 2 1234 5678</p>
        </div>
      </div>
    </section>
  )
}
