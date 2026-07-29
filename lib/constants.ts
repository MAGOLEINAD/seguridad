export const empresa = {
  nombre: "Romeo Seguridad",
  eslogan: "Protegiendo lo que más amas",
  descripcion:
    "Empresa de seguridad electrónica en Buenos Aires especializada en cámaras de seguridad, alarmas, control de accesos, cajas fuertes, videoporteros y cerraduras inteligentes.",
  telefono: "11 5803-6300",
  telefonoTelHref: "+541158036300",
  telefonoWhatsapp: "5491158036300",
  email: "info@romeoseguridad.com",
  direccion: {
    calle: "Buenos Aires",
    ciudad: "Buenos Aires",
    provincia: "Buenos Aires",
    pais: "Argentina",
  },
  horario: "Lunes a viernes de 9 a 18 h",
  redes: {
    facebook: "https://facebook.com/romeoseguridad",
    instagram: "https://instagram.com/romeoseguridad",
    linkedin: "https://linkedin.com/company/romeoseguridad",
    youtube: "https://youtube.com/@romeoseguridad",
    x: "https://x.com/romeoseguridad",
    tiktok: "https://tiktok.com/@romeoseguridad",
  },
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://romeoseguridad.com.ar";

export function whatsappLink(mensaje = "Hola, quiero más información sobre sus servicios de seguridad.") {
  const texto = encodeURIComponent(mensaje);
  return `https://wa.me/${empresa.telefonoWhatsapp}?text=${texto}`;
}
