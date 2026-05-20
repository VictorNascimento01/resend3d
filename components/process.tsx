const steps = [
  {
    number: "01",
    title: "Briefing",
    description:
      "Entendemos suas necessidades, requisitos técnicos e prazo. Analisamos o projeto e definimos a melhor abordagem.",
  },
  {
    number: "02",
    title: "Modelagem 3D",
    description:
      "Nossa equipe desenvolve ou otimiza o modelo 3D para impressão, garantindo precisão dimensional e viabilidade técnica.",
  },
  {
    number: "03",
    title: "Produção",
    description:
      "Utilizamos a tecnologia e material mais adequados para seu projeto. Controle de qualidade em todas as etapas.",
  },
  {
    number: "04",
    title: "Entrega",
    description:
      "Acabamento profissional e logística eficiente. Peças prontas para uso ou montagem com documentação completa.",
  },
]

export function Process() {
  return (
    <section id="como-funciona" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Como Funciona
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Processo simples e transparente
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Do primeiro contato à entrega, acompanhe cada etapa do seu projeto
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-border -translate-x-8" />
              )}
              <div className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <span className="text-xl font-bold">{step.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
