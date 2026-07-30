import Image from "next/image";
import { Clock, HeadphonesIcon, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";

const items = [
  {
    icon: Clock,
    title: "Monitoreo 24/7",
    description: "Vigilancia y respuesta permanente, todos los días del año.",
  },
  {
    icon: Wrench,
    title: "Instalación profesional",
    description: "Equipo técnico propio, sin intermediarios ni tercerización.",
  },
  {
    icon: ShieldCheck,
    title: "Tecnología de punta",
    description: "Equipos actualizados de las principales marcas del mercado.",
  },
  {
    icon: HeadphonesIcon,
    title: "Soporte post-venta",
    description: "Acompañamiento y mantenimiento después de la instalación.",
  },
];

export function TrustSection() {
  return (
    <section className="border-b border-border py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-xl sm:aspect-[16/10] lg:aspect-[4/5]">
            <Image
              src="/images/smart-lock.jpg"
              alt="Cerradura inteligente instalada en el acceso de una vivienda"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {items.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col items-start gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="font-semibold text-foreground">{title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
