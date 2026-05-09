"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { Reveal } from "@/components/ui/Reveal";
import { PERSONAS, type Persona } from "@/lib/clara-data";

const VARIANTS: Record<Persona["variant"], string> = {
  violet: "bg-gradient-to-br from-[var(--color-lavender)] to-[var(--color-violet)]",
  rose: "bg-gradient-to-br from-[var(--color-rose)] to-[var(--color-sunset)]",
  ink: "bg-gradient-to-br from-[var(--color-cement)] to-[var(--color-eggplant)]",
};

export function Personas() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = gridRef.current.querySelectorAll(".clara-persona");
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(cards, {
              translateY: [40, 0],
              opacity: [0, 1],
              duration: 900,
              delay: stagger(110),
              ease: "outCubic",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18 }
    );
    observer.observe(gridRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="personas" className="bg-background py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="mb-4 section-eyebrow">Para quién</div>
          <h2 className="display-h mb-5 max-w-[800px] text-[clamp(34px,5vw,60px)] text-[var(--color-ink)]">
            CLARA es para <em className="italic text-[var(--color-violet)]">cualquiera</em> que paga impuestos.
          </h2>
          <p className="mb-14 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)]">
            No es un dashboard para auditores ni un chatbot genérico. Es una herramienta de explicación + acción, para personas que no leen contratos públicos por hobby.
          </p>
        </Reveal>

        <div ref={gridRef} className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PERSONAS.map((p) => (
            <article
              key={p.name}
              className="clara-persona group relative overflow-hidden rounded-md bg-background p-7 opacity-0 shadow-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(71,57,130,0.08)_0%,rgba(71,57,130,0)_70%)] transition-transform duration-700 group-hover:scale-[1.4]" />

              <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full font-display text-[22px] font-medium text-white ${VARIANTS[p.variant]}`}>
                {p.initial}
              </div>

              <h3 className="display-h text-[28px] font-light text-[var(--color-ink)]">{p.name}</h3>
              <p className="mt-1 mb-4 font-meta text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-cement)]">
                {p.role}
              </p>

              <p className="relative mb-4 pl-4 font-display text-[17px] italic leading-snug text-[var(--color-charcoal)]">
                <span className="absolute inset-y-1.5 left-0 w-0.5 bg-[var(--color-violet)]" />
                &ldquo;{p.quote}&rdquo;
              </p>

              <p className="text-[14px] leading-relaxed text-[var(--color-dusk)]">{p.need}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
