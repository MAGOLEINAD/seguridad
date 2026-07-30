export const empresa = {
  nombre: "Romeo Seguridad",
  eslogan: "Protegiendo lo que más amas",
  descripcion:
    "Empresa de seguridad electrónica en Buenos Aires especializada en cámaras de seguridad, alarmas, control de accesos, cajas fuertes, videoporteros y cerraduras inteligentes.",
  telefono: "11 5803-6300",
  telefonoTelHref: "+541158036300",
  telefonoWhatsapp: "5491158036300",
  direccion: {
    calle: "Buenos Aires",
    ciudad: "Buenos Aires",
    provincia: "Buenos Aires",
    pais: "Argentina",
  },
  horario: "Lunes a viernes de 9 a 18 h",
  redes: {
    instagram: "https://instagram.com/romeo_seguridad",
  },
} as const;

// TODO: cambiar a "https://romeoseguridad.com.ar" (o setear NEXT_PUBLIC_SITE_URL) cuando el dominio esté activo.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://romeoseguridad.netlify.app";

export function whatsappLink(mensaje = "Hola, quiero más información sobre sus servicios de seguridad.") {
  const texto = encodeURIComponent(mensaje);
  return `https://wa.me/${empresa.telefonoWhatsapp}?text=${texto}`;
}
