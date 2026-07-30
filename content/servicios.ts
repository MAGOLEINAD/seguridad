import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  Camera,
  Fingerprint,
  Lock,
  ShieldCheck,
  Video,
} from "lucide-react";

export type Servicio = {
  slug: string;
  nombre: string;
  descripcionCorta: string;
  descripcionLarga: string[];
  beneficios: string[];
  icon: LucideIcon;
  keywords: string[];
};

export const servicios: Servicio[] = [
  {
    slug: "camaras-de-seguridad",
    nombre: "Cámaras de Seguridad",
    descripcionCorta:
      "Videovigilancia HD y 4K para monitorear tu hogar o negocio las 24 horas, desde cualquier lugar.",
    descripcionLarga: [
      "Instalamos sistemas de videovigilancia con cámaras HD y 4K, visión nocturna y detección inteligente de movimiento, adaptados al tamaño y las necesidades de tu casa, comercio o empresa en Buenos Aires.",
      "Accedé a las grabaciones en vivo o en diferido desde tu celular o computadora, con almacenamiento en la nube o en disco local, y recibí alertas automáticas ante cualquier actividad sospechosa.",
    ],
    beneficios: [
      "Monitoreo remoto desde el celular las 24 horas",
      "Visión nocturna y detección inteligente de movimiento",
      "Grabación en la nube o en disco local",
      "Instalación y configuración a cargo de nuestro equipo técnico",
    ],
    icon: Camera,
    keywords: [
      "cámaras de seguridad Buenos Aires",
      "instalación de cámaras CCTV",
      "videovigilancia para hogar y negocio",
    ],
  },
  {
    slug: "alarmas",
    nombre: "Alarmas",
    descripcionCorta:
      "Sistemas de alarma monitoreados y no monitoreados con respuesta inmediata ante intrusiones.",
    descripcionLarga: [
      "Diseñamos e instalamos sistemas de alarma perimetrales e interiores con sensores de movimiento, apertura de puertas y ventanas, y sirena disuasiva, pensados para casas, oficinas y locales comerciales.",
      "Ofrecemos opciones monitoreadas 24/7 con central de alarmas y respuesta ante emergencias, además de sistemas autónomos que envían notificaciones directas a tu teléfono.",
    ],
    beneficios: [
      "Sensores de movimiento y apertura de alta sensibilidad",
      "Opción de monitoreo 24/7 con central de alarmas",
      "Notificaciones instantáneas a tu celular",
      "Sirena disuasiva de alta potencia",
    ],
    icon: BellRing,
    keywords: [
      "alarmas para casas Buenos Aires",
      "sistema de alarma monitoreada",
      "alarmas para comercios",
    ],
  },
  {
    slug: "control-de-accesos",
    nombre: "Control de Accesos",
    descripcionCorta:
      "Gestión de ingresos por huella, tarjeta o código PIN, con registro de asistencia para empresas.",
    descripcionLarga: [
      "Implementamos sistemas de control de accesos por huella dactilar, tarjeta de proximidad o código PIN, ideales para consorcios, oficinas, industrias y comercios que necesitan restringir y auditar quién entra y sale.",
      "Sumamos control de asistencia del personal integrado, con reportes automáticos de horarios de entrada y salida.",
    ],
    beneficios: [
      "Acceso por huella dactilar, tarjeta o PIN",
      "Registro y reportes de asistencia del personal",
      "Restricción de acceso por horarios y sectores",
      "Integración con otros sistemas de seguridad",
    ],
    icon: Fingerprint,
    keywords: [
      "control de acceso biométrico",
      "control de asistencia empresas",
      "control de accesos Buenos Aires",
    ],
  },
  {
    slug: "cajas-fuertes",
    nombre: "Cajas Fuertes",
    descripcionCorta:
      "Cajas fuertes hechas a medida, de alta resistencia, con apertura electrónica o biométrica.",
    descripcionLarga: [
      "Fabricamos cajas fuertes a medida, diseñadas según el espacio disponible y el nivel de seguridad que necesites, ideales para proteger documentación, dinero y objetos de valor en el hogar o la empresa.",
      "Modelos con apertura electrónica, biométrica o combinada, y asesoramiento para definir el tamaño, la resistencia y las características de la caja fuerte a medida más adecuada para tu caso.",
    ],
    beneficios: [
      "Fabricación a medida según tus necesidades y el espacio disponible",
      "Distintos tamaños y niveles de resistencia",
      "Apertura electrónica, biométrica o combinada",
      "Ideal para hogares, oficinas y comercios",
      "Asesoramiento personalizado para elegir el modelo correcto",
    ],
    icon: Lock,
    keywords: [
      "cajas fuertes a medida Buenos Aires",
      "caja fuerte a medida para hogar",
      "caja fuerte biométrica",
    ],
  },
  {
    slug: "videoporteros",
    nombre: "Videoporteros",
    descripcionCorta:
      "Videoporteros inteligentes que te permiten ver y hablar con quien toca timbre desde tu celular.",
    descripcionLarga: [
      "Instalamos videoporteros con cámara HD, audio bidireccional y conectividad WiFi, para que puedas ver y hablar con cualquier visitante desde tu celular, estés donde estés.",
      "Compatibles con apertura remota de puertas y portones, ideales para casas, edificios y oficinas que buscan sumar una capa extra de control sobre quién ingresa.",
    ],
    beneficios: [
      "Video y audio en tiempo real desde el celular",
      "Apertura remota de puertas y portones",
      "Notificaciones ante cada visita, aunque no estés en casa",
      "Instalación prolija integrada a la fachada",
    ],
    icon: Video,
    keywords: [
      "videoportero inteligente",
      "portero eléctrico con cámara",
      "videoportero WiFi Buenos Aires",
    ],
  },
  {
    slug: "cerraduras-inteligentes",
    nombre: "Cerraduras Inteligentes",
    descripcionCorta:
      "Cerraduras con apertura por huella, clave o app, para dejar atrás las llaves tradicionales.",
    descripcionLarga: [
      "Reemplazamos las cerraduras tradicionales por cerraduras inteligentes con apertura por huella dactilar, clave numérica, tarjeta o aplicación móvil, sin perder la posibilidad de usar llave física de emergencia.",
      "Ideales para hogares, alquileres temporarios y oficinas que necesitan otorgar y revocar accesos de forma simple y segura, sin duplicar llaves.",
    ],
    beneficios: [
      "Apertura por huella, clave, tarjeta o app",
      "Alta y baja de usuarios en segundos",
      "Historial de aperturas y cierres",
      "Compatible con la mayoría de las puertas existentes",
    ],
    icon: ShieldCheck,
    keywords: [
      "cerradura inteligente Buenos Aires",
      "cerradura digital para casa",
      "cerradura con huella dactilar",
    ],
  },
];

export function getServicioBySlug(slug: string) {
  return servicios.find((servicio) => servicio.slug === slug);
}
