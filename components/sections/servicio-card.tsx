"use client";

import { ArrowRight } from "lucide-react";
import { getServicioBySlug } from "@/content/servicios";
import { useServicioDrawer } from "@/components/sections/servicio-drawer";

export function ServicioCard({ slug }: { slug: string }) {
  const { open } = useServicioDrawer();
  const servicio = getServicioBySlug(slug);
  if (!servicio) return null;
  const { nombre, descripcionCorta, icon: Icon } = servicio;

  return (
    <button
      type="button"
      onClick={() => open(slug)}
      className="group flex h-full w-full flex-col rounded-2xl border border-border bg-card p-7 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-foreground">{nombre}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {descripcionCorta}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Ver más
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </button>
  );
}
