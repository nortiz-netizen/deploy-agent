export function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Socios de Confianza en su Éxito
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Con más de dos décadas de experiencia, hemos ayudado a cientos de organizaciones a navegar desafíos
              empresariales complejos y alcanzar sus objetivos estratégicos.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nuestro equipo de profesionales experimentados aporta una profunda experiencia en finanzas, operaciones,
              recursos humanos y planificación estratégica para entregar resultados medibles.
            </p>
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Clientes Atendidos</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">20+</div>
                <div className="text-sm text-muted-foreground">Años de Experiencia</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Satisfacción del Cliente</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src="/professional-business-team-meeting-modern-office.jpg"
                alt="Nuestro Equipo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
