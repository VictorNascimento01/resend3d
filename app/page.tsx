import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Solutions } from "@/components/solutions"
import { Process } from "@/components/process"
import { Projects } from "@/components/projects"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Solutions />
      <Process />
      <Projects />
      <CTA />
      <Footer />
    </main>
  )
}
