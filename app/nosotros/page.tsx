import type { Metadata } from "next";
import { MapPin, ShieldCheck, Target, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { CTASection } from "@/components/sections/cta-section";
import { SkylineIllustration } from "@/components/illustrations/skyline";
import { PinClusterIllustration } from "@/components/illustrations/pin-cluster";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nosotros",
  description:
    "Conocé a Romeo Seguridad, empresa especializada en seguridad electrónica en Buenos Aires: nuestra misión, nuestros valores y nuestra zona de cobertura.",
  path: "/nosotros",
});

const valores = [
  {
    icon: ShieldCheck,
    title: "Misión",
    description:
      "Brindar soluciones de seguridad electrónica confiables y a medida, para que cada hogar y cada negocio esté protegido las 24 horas.",
  },
  {
    icon: Target,
    title: "Cómo trabajamos",
    description:
      "Evaluamos cada espacio en particular, diseñamos el sistema adecuado y lo instalamos con equipo técnico propio, sin intermediarios.",
  },
  {
    icon: Users,
    title: "Compromiso",
    description:
      "Acompañamos a nuestros clientes después de la instalación, con mantenimiento y soporte técnico continuo.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nosotros"
        title="Especialistas en seguridad electrónica en Buenos Aires"
        description="Ayudamos a familias, comercios e industrias a proteger lo que más les importa con tecnología confiable e instalación profesional."
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Nosotros" }]}
        illustration={
          <SkylineIllustration className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-white/40" />
        }
      />

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              Seguridad pensada para cada cliente
            </h2>
            <p className="mt-4 text-muted-foreground">
              En Romeo Seguridad diseñamos e instalamos sistemas de cámaras,
              alarmas, control de accesos, cajas fuertes, videoporteros y
              cerraduras inteligentes, adaptados a las necesidades reales de
              cada hogar, comercio o industria. Trabajamos con equipos
              actualizados y un servicio técnico propio, para que cada
              instalación sea prolija, confiable y fácil de usar.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {valores.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-border p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-primary">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-border bg-muted py-20">
        <PinClusterIllustration className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full text-primary/15" />
        <Container className="relative flex flex-col items-center gap-4 text-center">
          <span className="relative flex h-12 w-12 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent/20" aria-hidden />
            <span className="absolute inset-0 rounded-full bg-primary/5" aria-hidden />
            <MapPin className="relative h-6 w-6 text-primary" aria-hidden />
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Zona de cobertura
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Brindamos instalación y servicio técnico en Ciudad Autónoma de
            Buenos Aires y Gran Buenos Aires. Consultanos por tu zona.
          </p>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
