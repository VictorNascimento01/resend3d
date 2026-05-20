import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Solutions } from "@/components/solutions"
import { Process } from "@/components/process"
import { Projects } from "@/components/projects"
import { Gallery3D } from "@/components/gallery-3d"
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
      <Gallery3D />
      <CTA />
      <Footer />
    </main>
  )
}
