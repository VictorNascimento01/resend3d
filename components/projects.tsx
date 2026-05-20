import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const projects = [
  {
    title: "Reservatório para Equipamento Agrícola",
    category: "Agronegócio",
    description: "Peça desenvolvida sob medida para suprir a necessidade de uma empresa agrícola. Projeto exclusivo que continua em uso até hoje, comprovando a durabilidade e qualidade da impressão 3D.",
    stats: ["Projeto exclusivo", "Em uso até hoje"],
    image: "/images/projeto-agricola.png",
  },
  {
    title: "Protótipo de Dispositivo Médico",
    category: "Saúde",
    description: "Desenvolvimento de protótipo funcional para equipamento de diagnóstico com tolerâncias de 0.1mm.",
    stats: ["72h de entrega", "Material biocompatível"],
    image: null,
  },
  {
    title: "Ferramentaria Industrial",
    category: "Manufatura",
    description: "Gabaritos customizados para linha de montagem, reduzindo tempo de setup em 40%.",
    stats: ["15 peças", "Nylon reforçado"],
    image: null,
  },
]

export function Projects() {
  return (
    <section id="projetos" className="py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Projetos
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Cases de sucesso
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Conheça alguns dos projetos que realizamos para nossos clientes
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              {project.image ? (
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-primary/40 group-hover:text-primary/60 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
                    />
                  </svg>
                </div>
              )}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                    {project.category}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.stats.map((stat) => (
                    <span
                      key={stat}
                      className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
