import Link from "next/link"
import Image from "next/image"

const navigation = {
  solutions: [
    { name: "Prototipagem Rápida", href: "#" },
    { name: "Peças Funcionais", href: "#" },
    { name: "Engenharia Reversa", href: "#" },
    { name: "Ferramentaria", href: "#" },
  ],
  company: [
    { name: "Sobre Nós", href: "#" },
    { name: "Projetos", href: "#projetos" },
    { name: "Blog", href: "#" },
    { name: "Contato", href: "#" },
  ],
  support: [
    { name: "FAQ", href: "#" },
    { name: "Materiais", href: "#" },
    { name: "Acabamentos", href: "#" },
    { name: "Política de Privacidade", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/images/logo-resende3d.jpeg" 
                alt="Resende 3D Logo" 
                width={44} 
                height={44} 
                className="rounded-full"
              />
              <span className="text-xl font-bold text-foreground">Resende 3D</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Transformando ideias em realidade através da impressão 3D industrial. 
              Qualidade, precisão e inovação.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Soluções</h3>
            <ul className="space-y-3">
              {navigation.solutions.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Empresa</h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Suporte</h3>
            <ul className="space-y-3">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Resende 3D. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
