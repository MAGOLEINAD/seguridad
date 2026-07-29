import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ConnectedDotsIllustration } from "@/components/illustrations/connected-dots";
import { ScanCornerIllustration } from "@/components/illustrations/scan-corner";
import { empresa, whatsappLink } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white">
      <ConnectedDotsIllustration className="pointer-events-none absolute inset-0 h-full w-full text-white/30" />
      <ScanCornerIllustration className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rotate-180 text-white/25" />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          ¿Listo para proteger lo que más amás?
        </h2>
        <p className="max-w-xl text-white/75">
          Contanos qué necesitás proteger y te asesoramos sin cargo para
          encontrar la solución de seguridad ideal para tu hogar o negocio.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/contacto" size="lg">
            Pedir presupuesto
          </Button>
          <Button href={whatsappLink()} variant="outline" size="lg" external>
            Escribir por WhatsApp
          </Button>
        </div>
        <p className="text-sm text-white/60">
          O llamanos al{" "}
          <a href={`tel:${empresa.telefonoTelHref}`} className="font-semibold text-accent">
            {empresa.telefono}
          </a>
        </p>
      </Container>
    </section>
  );
}
