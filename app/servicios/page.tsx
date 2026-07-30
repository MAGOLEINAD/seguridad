import type { Metadata } from "next";
import { servicios } from "@/content/servicios";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ServicioCard } from "@/components/sections/servicio-card";
import { CTASection } from "@/components/sections/cta-section";
import { ApertureIllustration } from "@/components/illustrations/aperture";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Servicios de seguridad electrónica",
  description:
    "Conocé nuestros servicios de seguridad electrónica: cámaras, alarmas, control de accesos, cajas fuertes, videoporteros y cerraduras inteligentes en Buenos Aires.",
  path: "/servicios",
});

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title="Seguridad electrónica integral para tu hogar o negocio"
        description="Combinamos tecnología de punta con instalación profesional para que estés protegido las 24 horas, los 365 días del año."
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]}
        illustration={
          <ApertureIllustration className="pointer-events-none absolute -right-16 -top-16 h-96 w-96 text-white/50" />
        }
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((servicio) => (
              <ServicioCard key={servicio.slug} slug={servicio.slug} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
