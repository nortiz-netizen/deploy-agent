export function Hero() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-background z-0" />

      <div className="absolute inset-0 z-0">
        <img
          src="/professional-business-strategy-chess-pieces-leader.jpg"
          alt="Liderazgo Estratégico"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Asesoría Estratégica para la Transformación Empresarial
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Nos asociamos con organizaciones para navegar desafíos complejos, optimizar operaciones e impulsar un
            crecimiento sostenible a través de servicios de consultoría expertos.
          </p>
        </div>
      </div>
    </section>
  )
}
