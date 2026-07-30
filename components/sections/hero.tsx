import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40"
        aria-hidden
      />

      <Container className="relative py-24 lg:py-32">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">
            <ShieldCheck className="h-4 w-4 text-accent" aria-hidden />
            Seguridad electrónica en Buenos Aires
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Protegiendo lo
            <br className="hidden sm:inline" /> que{" "}
            <br className="sm:hidden" />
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
      </Container>
    </section>
  );
}
