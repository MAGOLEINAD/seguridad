"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { getServicioBySlug } from "@/content/servicios";
import { whatsappLink } from "@/lib/constants";
import { Button } from "@/components/ui/button";

type DrawerContextValue = {
  open: (slug: string) => void;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

export function useServicioDrawer() {
  const ctx = useContext(DrawerContext);
  if (!ctx) {
    throw new Error("useServicioDrawer debe usarse dentro de ServicioDrawerProvider");
  }
  return ctx;
}

export function ServicioDrawerProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const servicio = slug ? getServicioBySlug(slug) : undefined;

  useEffect(() => {
    if (!slug) return;
    const frame = requestAnimationFrame(() => setVisible(true));
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  function close() {
    setVisible(false);
    setTimeout(() => setSlug(null), 200);
  }

  return (
    <DrawerContext.Provider value={{ open: setSlug }}>
      {children}

      {servicio && (
        <div className="fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="Cerrar panel de servicio"
            onClick={close}
            className={`absolute inset-0 bg-primary/40 backdrop-blur-sm transition-opacity duration-200 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="servicio-drawer-title"
            className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-y-auto bg-card shadow-2xl transition-transform duration-200 ${
              visible ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex items-start justify-between border-b border-border p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <servicio.icon className="h-5 w-5" aria-hidden />
                </span>
                <h2 id="servicio-drawer-title" className="text-lg font-bold text-foreground">
                  {servicio.nombre}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="flex-1 space-y-4 p-6 text-sm leading-relaxed text-foreground/80">
              {servicio.descripcionLarga.map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}

              <h3 className="pt-2 text-base font-semibold text-foreground">
                Beneficios
              </h3>
              <ul className="space-y-3">
                {servicio.beneficios.map((beneficio) => (
                  <li key={beneficio} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <span>{beneficio}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-border p-6">
              <Button
                href={whatsappLink(
                  `Hola, quiero más información sobre ${servicio.nombre.toLowerCase()}.`
                )}
                external
                className="w-full"
                onClick={close}
              >
                Pedir por WhatsApp
              </Button>
              <Link
                href={`/servicios/${servicio.slug}`}
                onClick={close}
                className="flex items-center justify-center gap-1.5 py-1 text-sm font-semibold text-foreground hover:text-accent"
              >
                Ver página completa
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      )}
    </DrawerContext.Provider>
  );
}
