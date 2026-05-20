import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Layers, Cog, Cpu, Wrench, Rocket, Shield } from "lucide-react"

const solutions = [
  {
    icon: Layers,
    title: "Prototipagem Rápida",
    description:
      "Transforme conceitos em protótipos físicos em até 24 horas. Ideal para validar designs e acelerar o desenvolvimento de produtos.",
  },
  {
    icon: Cog,
    title: "Peças Funcionais",
    description:
      "Produção de peças de uso final com materiais de alta performance. Resistência mecânica e térmica para aplicações industriais.",
  },
  {
    icon: Cpu,
    title: "Engenharia Reversa",
    description:
      "Digitalização e reprodução de peças existentes. Escaneamento 3D de precisão para criar réplicas ou melhorias.",
  },
  {
    icon: Wrench,
    title: "Ferramentaria",
    description:
      "Gabaritos, moldes e ferramentas customizadas. Reduza custos e prazos na criação de dispositivos de produção.",
  },
  {
    icon: Rocket,
    title: "Produção em Lote",
    description:
      "Fabricação de pequenas e médias séries sem necessidade de moldes. Flexibilidade e economia para demandas variáveis.",
  },
  {
    icon: Shield,
    title: "Consultoria Técnica",
    description:
      "Análise de viabilidade e otimização de projetos para impressão 3D. Suporte completo do conceito à fabricação.",
  },
]

export function Solutions() {
  return (
    <section id="solucoes" className="py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Nossas Soluções
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Soluções completas em impressão 3D para sua empresa
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Da ideia ao produto final, oferecemos todo o suporte técnico que você precisa
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => (
            <Card
              key={solution.title}
              className="group border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <solution.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-foreground">{solution.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {solution.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
