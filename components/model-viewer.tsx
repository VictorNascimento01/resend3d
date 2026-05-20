"use client"

import { useEffect } from "react"

export function ModelViewer() {
  useEffect(() => {
    import("@google/model-viewer")
  }, [])

  return (
    <section id="modelo3d" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Visualização 3D
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Veja o modelo antes de imprimir
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Gire, aproxime e explore o modelo em 3D diretamente no navegador
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-border bg-muted/30 shadow-xl">
          <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Modelo interativo — arraste para girar
          </div>

          {/* @ts-ignore */}
          <model-viewer
            src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
            alt="Modelo 3D de exemplo"
            auto-rotate
            camera-controls
            shadow-intensity="1"
            style={{
              width: "100%",
              height: "500px",
              backgroundColor: "transparent",
            }}
          />
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Este é um modelo de demonstração. Seus projetos reais serão exibidos aqui.
        </p>
      </div>
    </section>
  )
}
