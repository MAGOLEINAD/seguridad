import { servicios } from "@/content/servicios";
import { Container } from "@/components/ui/container";
import { ServicioCard } from "@/components/sections/servicio-card";
import { ServiciosSwiper } from "@/components/sections/servicios-swiper";
import { BlueprintGridIllustration } from "@/components/illustrations/blueprint-grid";

export function ServiciosGrid() {
  return (
    <section className="relative overflow-hidden bg-muted py-20">
      <BlueprintGridIllustration className="pointer-events-none absolute -right-20 -top-10 h-80 w-80 text-primary/20" />
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            Nuestros servicios
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Soluciones de seguridad para cada necesidad
          </h2>
          <p className="mt-4 text-muted-foreground">
            Diseñamos e instalamos sistemas a medida para hogares, comercios
            e industrias en Buenos Aires.
          </p>
        </div>

        <div className="mt-14 sm:hidden">
          <ServiciosSwiper />
        </div>

        <div className="mt-14 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio) => (
            <ServicioCard key={servicio.slug} slug={servicio.slug} />
          ))}
        </div>
      </Container>
    </section>
  );
}
