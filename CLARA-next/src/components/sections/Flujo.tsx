"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircleQuestion, Languages, BarChart3, Megaphone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { FLOW_STEPS } from "@/lib/clara-data";

const ICONS = {
  "message-circle-question": MessageCircleQuestion,
  languages: Languages,
  "bar-chart-3": BarChart3,
  megaphone: Megaphone,
} as const;

export function Flujo() {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current || !containerRef.current) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 50%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLDivElement>(".clara-step").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="flujo" className="bg-[var(--color-platinum)] py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="mb-4 section-eyebrow">Cómo funciona</div>
          <h2 className="display-h mb-5 max-w-[800px] text-[clamp(34px,5vw,60px)] text-[var(--color-ink)]">
            Cuatro pasos. <em className="italic text-[var(--color-violet)]">Cero jerga.</em>
          </h2>
          <p className="mb-14 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)]">
            CLARA es un orquestador agentic: no es un solo prompt — es un equipo de sub-agentes especializados que se reparten la tarea de leer el contrato, traducirlo, compararlo con datos vivos y armar tu siguiente paso.
          </p>
        </Reveal>

        <div ref={containerRef} className="relative">
          <div className="absolute left-0 right-0 top-[30px] hidden h-px md:block">
            <div
              ref={lineRef}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-gradient-to-r from-transparent via-[var(--color-slate)] to-transparent"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {FLOW_STEPS.map((step) => {
              const Icon = ICONS[step.icon];
              return (
                <div
                  key={step.num}
                  className="clara-step relative flex flex-col gap-3 rounded-md bg-background p-6 shadow-card"
                >
                  <div className="md:-mt-12 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-ink)] font-display text-base text-[var(--color-canvas)] shadow-[0_0_0_6px_var(--color-platinum)]">
                    {step.num}
                  </div>
                  <Icon size={28} className="text-[var(--color-violet)]" />
                  <p className="font-mono text-[11px] tracking-tight text-[var(--color-violet)]">
                    {step.tag}
                  </p>
                  <h3 className="display-h text-[26px] font-light text-[var(--color-ink)]">
                    {step.name}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[var(--color-dusk)]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
