"use client"

import { useEffect, useRef, useState } from "react"
import { Upload, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Gallery3D() {
  const modelRef = useRef<any>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [modelSrc, setModelSrc] = useState("https://modelviewer.dev/shared-assets/models/Astronaut.glb")

  useEffect(() => {
    import("@google/model-viewer")
  }, [])

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    setModelSrc(url)
    setFileName(file.name)
  }

  function handleReset() {
    setModelSrc("https://modelviewer.dev/shared-assets/models/Astronaut.glb")
    setFileName(null)
  }

  return (
    <section id="galeria" className="py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Galeria de Projetos
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Visualize modelos 3D em tempo real
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Faça upload do seu modelo e veja como ele ficará antes de imprimir
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Viewer */}
          <div className="relative rounded-3xl overflow-hidden border border-border bg-card shadow-xl">
            <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              {fileName ? fileName : "Modelo de demonstração"}
            </div>

            {/* @ts-ignore */}
            <model-viewer
              ref={modelRef}
              src={modelSrc}
              alt="Modelo 3D"
              auto-rotate
              camera-controls
              shadow-intensity="1"
              style={{
                width: "100%",
                height: "480px",
                backgroundColor: "transparent",
              }}
            />
          </div>

          {/* Upload area */}
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-dashed border-border hover:border-primary/50 transition-colors p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Envie seu modelo 3D
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Faça upload do arquivo e visualize instantaneamente no navegador
              </p>
              <label htmlFor="model-upload">
                <Button className="cursor-pointer" asChild>
                  <span>Selecionar arquivo</span>
                </Button>
              </label>
              <input
                id="model-upload"
                type="file"
                accept=".glb,.gltf"
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>

            {/* Accepted formats */}
            <div className="rounded-2xl bg-card border border-border p-6 space-y-3">
              <h4 className="text-sm font-semibold text-foreground">Formatos aceitos</h4>
              <div className="flex flex-wrap gap-2">
                {[".glb", ".gltf"].map((fmt) => (
                  <span
                    key={fmt}
                    className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                  >
                    {fmt}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Tem um arquivo <strong>.stl</strong> ou <strong>.obj</strong>? Converta gratuitamente em{" "}
                <a
                  href="https://www.convertio.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2"
                >
                  convertio.co
                </a>{" "}
                antes de fazer o upload.
              </p>
            </div>

            {fileName && (
              <Button variant="outline" className="w-full gap-2" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" />
                Voltar ao modelo de demonstração
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
