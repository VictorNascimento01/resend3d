import { Button } from "@/components/ui/button"
import { ArrowRight, Mail, Phone } from "lucide-react"

export function CTA() {
  return (
    <section id="sobre" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-16 lg:px-16 lg:py-24">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-background sm:text-4xl text-balance">
                Pronto para transformar sua ideia em realidade?
              </h2>
              <p className="text-lg text-background/70 leading-relaxed">
                Entre em contato com nossa equipe e receba um orçamento personalizado em até 24 horas. 
                Estamos prontos para ajudar no seu próximo projeto.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90" asChild>
                  <a href="https://wa.me/5519981587873" target="_blank" rel="noopener noreferrer">
                    Solicitar Orçamento
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="gap-2 border-background/20 text-background bg-transparent hover:bg-background/10 hover:text-background"
                  asChild
                >
                  <a href="https://wa.me/5519981587873" target="_blank" rel="noopener noreferrer">
                    Falar com Especialista
                  </a>
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-2xl bg-background/10 p-4 sm:p-6">
                <div className="flex-shrink-0 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-background/60">E-mail</p>
                  <p className="text-sm sm:text-lg font-medium text-background truncate">resende3d@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-background/10 p-4 sm:p-6">
                <div className="flex-shrink-0 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-background/60">Telefone</p>
                  <p className="text-sm sm:text-lg font-medium text-background">(19) 98158-7873</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
