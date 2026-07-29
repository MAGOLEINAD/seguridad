# Romeo Seguridad

Sitio institucional de Romeo Seguridad (seguridad electrónica en Buenos Aires), construido con Next.js (App Router) + TypeScript + Tailwind CSS, optimizado para SEO y pensado para deployar en Netlify.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Estructura

- `app/` — páginas (Home, Servicios, Nosotros, Contacto) y rutas especiales (`sitemap.ts`, `robots.ts`).
- `components/` — componentes de layout, secciones y UI reutilizables.
- `content/servicios.ts` — fuente única de verdad de los 6 servicios (nombre, descripciones, ícono, keywords). Se usa para el menú, la home, las páginas de detalle y el sitemap.
- `lib/constants.ts` — datos de la empresa (teléfono, email, dirección, redes). **Actualizar con los datos reales antes de publicar.**
- `lib/seo.ts` — helpers para metadata y JSON-LD (`LocalBusiness`, `Service`, `BreadcrumbList`).

## Variables de entorno

Copiá `.env.example` a `.env.local` y completá:

- `NEXT_PUBLIC_SITE_URL` — dominio final del sitio (se usa en metadata, sitemap y JSON-LD).
- `NEXT_PUBLIC_GA_ID` — ID de Google Analytics 4 (opcional).
- `GOOGLE_SITE_VERIFICATION` — código de verificación de Google Search Console (opcional).

## Contacto

No hay formulario de contacto: todos los CTA del sitio ("Pedir presupuesto", botón flotante, `/contacto`) llevan directo a WhatsApp con un mensaje precargado (`lib/constants.ts` → `whatsappLink`). Si más adelante se quiere sumar un formulario, la opción recomendada sigue siendo [Netlify Forms](https://docs.netlify.com/forms/setup/).

## Deploy en Netlify

El repo incluye `netlify.toml` con el plugin `@netlify/plugin-nextjs`. Solo hace falta conectar el repositorio en Netlify y configurar las variables de entorno de arriba.

## Pendientes antes de publicar

- Confirmar dirección real y horario en `lib/constants.ts` (el teléfono ya está cargado).
- Sumar logo cuando esté disponible. El diseño es intencionalmente 100% tipográfico/iconográfico (sin fotos) para verse prolijo y liviano sin depender de fotografía de stock.
- Cargar `NEXT_PUBLIC_SITE_URL` con el dominio definitivo en Netlify.
