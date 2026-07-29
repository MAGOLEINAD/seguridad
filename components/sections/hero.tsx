import { ShieldCheck } from "lucide-react";
import { servicios } from "@/content/servicios";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ShieldRadarIllustration } from "@/components/illustrations/shield-radar";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />

      <Container className="relative grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">
            <ShieldCheck className="h-4 w-4 text-accent" aria-hidden />
            Seguridad electrónica en Buenos Aires
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Protegiendo lo que{" "}
            <span className="text-accent">más amás</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Cámaras, alarmas, control de accesos y cerraduras inteligentes
            instaladas por especialistas. Tecnología de punta con monitoreo
            constante y respuesta inmediata ante cualquier amenaza.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contacto" size="lg">
              Pedir presupuesto
            </Button>
            <Button href="/servicios" variant="outline" size="lg">
              Ver servicios
            </Button>
          </div>
        </div>

        <div className="relative">
          <ShieldRadarIllustration className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2" />

          <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2">
            {servicios.map(({ slug, nombre, icon: Icon }) => (
              <div
                key={slug}
                className="flex flex-col items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-white">
                  {nombre}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
