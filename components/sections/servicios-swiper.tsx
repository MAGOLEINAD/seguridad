"use client";

import { useEffect, useRef, useState } from "react";
import { servicios } from "@/content/servicios";
import { ServicioCard } from "@/components/sections/servicio-card";

export function ServiciosSwiper() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!mostVisible) return;
        const index = cardRefs.current.findIndex((el) => el === mostVisible.target);
        if (index !== -1) setActiveIndex(index);
      },
      { root: track, threshold: [0.5, 0.75, 1] }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function scrollToIndex(index: number) {
    cardRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }

  return (
    <div>
      <div
        ref={trackRef}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {servicios.map((servicio, index) => (
          <div
            key={servicio.slug}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="w-[80%] shrink-0 snap-center"
          >
            <ServicioCard slug={servicio.slug} />
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {servicios.map((servicio, index) => (
          <button
            key={servicio.slug}
            type="button"
            onClick={() => scrollToIndex(index)}
            aria-label={`Ir a ${servicio.nombre}`}
            aria-current={index === activeIndex}
            className={`h-2 rounded-full transition-all ${
              index === activeIndex ? "w-6 bg-accent" : "w-2 bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
