import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { TrustSection } from "@/components/sections/trust-section";
import { ServiciosGrid } from "@/components/sections/servicios-grid";
import { CTASection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Seguridad electrónica en Buenos Aires",
  description:
    "Cámaras de seguridad, alarmas, control de accesos, cajas fuertes, videoporteros y cerraduras inteligentes. Instalación profesional y monitoreo 24/7 en Buenos Aires.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <TrustSection />
      <ServiciosGrid />
      <CTASection />
    </>
  );
}
