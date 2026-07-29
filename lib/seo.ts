import type { Metadata } from "next";
import { empresa, siteUrl } from "./constants";
import type { Servicio } from "@/content/servicios";

type BuildMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({
  title,
  description,
  path,
}: BuildMetadataOptions): Metadata {
  const url = new URL(path, siteUrl).toString();
  const fullTitle = path === "/" ? title : `${title} | ${empresa.nombre}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: empresa.nombre,
      locale: "es_AR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: empresa.nombre,
    description: empresa.descripcion,
    url: siteUrl,
    telephone: empresa.telefono,
    email: empresa.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: empresa.direccion.ciudad,
      addressRegion: empresa.direccion.provincia,
      addressCountry: "AR",
    },
    areaServed: {
      "@type": "City",
      name: "Buenos Aires",
    },
    sameAs: Object.values(empresa.redes),
  };
}

export function servicioJsonLd(servicio: Servicio) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: servicio.nombre,
    name: servicio.nombre,
    description: servicio.descripcionCorta,
    provider: {
      "@type": "ProfessionalService",
      name: empresa.nombre,
      telephone: empresa.telefono,
      url: siteUrl,
    },
    areaServed: {
      "@type": "City",
      name: "Buenos Aires",
    },
    url: new URL(`/servicios/${servicio.slug}`, siteUrl).toString(),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}
