import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/social-icons";
import { servicios } from "@/content/servicios";
import { empresa } from "@/lib/constants";
import { Container } from "@/components/ui/container";

const socialLinks = [
  { label: "Instagram", href: empresa.redes.instagram, icon: InstagramIcon },
];

export function Footer() {
  return (
    <footer className="bg-primary text-white/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <Image
              src="/images/logo-mark-accent.png"
              alt=""
              width={465}
              height={400}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span className="text-base font-bold">{empresa.nombre}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {empresa.eslogan}. Seguridad electrónica profesional para hogares
            y empresas en Buenos Aires.
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Servicios">
          <p className="text-sm font-semibold text-white">Servicios</p>
          <ul className="mt-4 space-y-2 text-sm">
            {servicios.map((servicio) => (
              <li key={servicio.slug}>
                <Link
                  href={`/servicios/${servicio.slug}`}
                  className="text-white/70 transition-colors hover:text-accent"
                >
                  {servicio.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Empresa">
          <p className="text-sm font-semibold text-white">Empresa</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/nosotros" className="text-white/70 transition-colors hover:text-accent">
                Nosotros
              </Link>
            </li>
            <li>
              <Link href="/servicios" className="text-white/70 transition-colors hover:text-accent">
                Todos los servicios
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="text-white/70 transition-colors hover:text-accent">
                Contacto
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-white">Contacto</p>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>{empresa.direccion.ciudad}, {empresa.direccion.pais}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              <a href={`tel:${empresa.telefonoTelHref}`} className="hover:text-accent">
                {empresa.telefono}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {empresa.nombre}. Todos los derechos
            reservados.
          </p>
          <p>Buenos Aires, Argentina</p>
        </Container>
      </div>
    </footer>
  );
}
