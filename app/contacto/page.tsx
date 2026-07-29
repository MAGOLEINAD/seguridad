import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { servicios } from "@/content/servicios";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";
import { ScanCornerIllustration } from "@/components/illustrations/scan-corner";
import { empresa, whatsappLink } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contacto",
  description:
    "Contactá a Romeo Seguridad por WhatsApp para pedir un presupuesto sin cargo de cámaras, alarmas, control de accesos y más en Buenos Aires.",
  path: "/contacto",
});

const infoItems = [
  {
    icon: Phone,
    title: "Teléfono",
    value: empresa.telefono,
    href: `tel:${empresa.telefonoTelHref}`,
  },
  {
    icon: Mail,
    title: "Email",
    value: empresa.email,
    href: `mailto:${empresa.email}`,
  },
  {
    icon: MapPin,
    title: "Zona de cobertura",
    value: "CABA y Gran Buenos Aires, Argentina",
  },
  {
    icon: Clock,
    title: "Horario de atención",
    value: empresa.horario,
  },
];

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title="Escribinos por WhatsApp y pedí tu presupuesto sin cargo"
        description="Es la forma más rápida de contactarnos: contanos qué necesitás proteger y te asesoramos al toque."
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]}
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-primary p-8 text-white sm:p-10">
              <ScanCornerIllustration className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 text-white/25" />
              <div className="relative">
                <h2 className="text-2xl font-bold tracking-tight">
                  Hablemos por WhatsApp
                </h2>
                <p className="mt-3 text-white/75">
                  Tocá el botón, contanos qué querés proteger y en minutos te
                  respondemos con la mejor solución y un presupuesto sin cargo.
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center justify-center rounded-full bg-[#25D366] px-8 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Escribinos por WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                O consultanos directamente por un servicio
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {servicios.map((servicio) => (
                  <a
                    key={servicio.slug}
                    href={whatsappLink(
                      `Hola, quiero más información sobre ${servicio.nombre.toLowerCase()}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-primary transition-colors hover:border-accent hover:text-accent"
                  >
                    <servicio.icon className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    {servicio.nombre}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-muted p-7">
              <h2 className="text-lg font-semibold text-primary">
                También podés contactarnos por
              </h2>
              <ul className="mt-6 space-y-5">
                {infoItems.map(({ icon: Icon, title, value, href }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-primary">{title}</p>
                      {href ? (
                        <a href={href} className="text-sm text-muted-foreground hover:text-accent">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
