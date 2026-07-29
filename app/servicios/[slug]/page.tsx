import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getServicioBySlug, servicios } from "@/content/servicios";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/sections/page-header";
import { ServicioCard } from "@/components/sections/servicio-card";
import { CTASection } from "@/components/sections/cta-section";
import { ScanCornerIllustration } from "@/components/illustrations/scan-corner";
import { whatsappLink } from "@/lib/constants";
import { buildMetadata, breadcrumbJsonLd, servicioJsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicios.map((servicio) => ({ slug: servicio.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const servicio = getServicioBySlug(slug);
  if (!servicio) return {};

  return buildMetadata({
    title: servicio.nombre,
    description: servicio.descripcionCorta,
    path: `/servicios/${servicio.slug}`,
  });
}

export default async function ServicioDetailPage({ params }: Props) {
  const { slug } = await params;
  const servicio = getServicioBySlug(slug);

  if (!servicio) {
    notFound();
  }

  const otrosServicios = servicios.filter((item) => item.slug !== servicio.slug);
  const jsonLd = [
    servicioJsonLd(servicio),
    breadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Servicios", path: "/servicios" },
      { name: servicio.nombre, path: `/servicios/${servicio.slug}` },
    ]),
  ];

  return (
    <>
      {jsonLd.map((item) => (
        <script
          key={item["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}

      <PageHeader
        eyebrow="Servicio"
        title={servicio.nombre}
        description={servicio.descripcionCorta}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: servicio.nombre },
        ]}
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4 text-base leading-relaxed text-foreground/80">
              {servicio.descripcionLarga.map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </div>

            <h2 className="mt-10 text-xl font-semibold text-primary">
              Beneficios
            </h2>
            <ul className="mt-4 space-y-3">
              {servicio.beneficios.map((beneficio) => (
                <li key={beneficio} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span className="text-foreground/80">{beneficio}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="relative h-fit overflow-hidden rounded-2xl border border-border bg-primary p-7 text-white">
            <ScanCornerIllustration className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-white/25" />
            <div className="relative">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <servicio.icon className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="mt-4 text-lg font-semibold">
                ¿Te interesa este servicio?
              </h2>
              <p className="mt-2 text-sm text-white/70">
                Pedí un presupuesto sin cargo por WhatsApp y te asesoramos para
                encontrar la mejor solución.
              </p>
              <Button
                href={whatsappLink(
                  `Hola, quiero más información sobre ${servicio.nombre.toLowerCase()}.`
                )}
                external
                className="mt-6 w-full"
              >
                Pedir por WhatsApp
              </Button>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-t border-border bg-muted py-20">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            Otros servicios
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otrosServicios.map((item) => (
              <ServicioCard key={item.slug} slug={item.slug} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
