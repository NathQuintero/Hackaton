"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowRight, Calendar, MapPin, Trophy } from "lucide-react";
import Link from "next/link";
import { ParticleField } from "@/components/three/ParticleField";
import { Reveal } from "@/components/ui/Reveal";
import { TEAM } from "@/lib/clara-data";

const TIMELINE = [
  { date: "2026-04 · Ronda 1", body: "Hackathon Colombia 5.0 — el equipo construye su primer prototipo de análisis SECOP." },
  { date: "2026-05-04 · Ronda 2", body: "Carga de 5.6M filas históricas + 1M del 2026 en Postgres 16. 18 endpoints production-ready en api-ronda2.tikno.pro." },
  { date: "2026-05-09 · Day 2 (hoy)", body: "CLARA — agentic runtime con MiniMax M2.7, swarm de sub-agentes, output ciudadano. 3 horas de desarrollo, 4 personas." },
  { date: "Post-hackatón", body: "Expandir las 3 señales a las 12 originales (S-04..S-12). Cobertura nacional. Plug-in con Ministerio de Hacienda." },
];

export default function EquipoPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-16 pt-32">
        <ParticleField density={500} color="#9e91d6" />
        <div className="container-page relative">
          <Reveal>
            <div className="mb-5 section-eyebrow">El equipo</div>
            <h1 className="display-h max-w-[920px] text-[clamp(38px,5.5vw,68px)] text-[var(--color-ink)]">
              Cuatro personas.{" "}
              <em className="italic text-[var(--color-violet)]">Tres horas.</em>{" "}
              Una idea testaruda.
            </h1>
            <p className="mt-7 max-w-[720px] text-lg leading-relaxed text-[var(--color-dusk)]">
              Somos <strong className="font-semibold text-[var(--color-ink)]">Syntax Error</strong>: dos backenders y dos frontenders del Hackathon Colombia 5.0 que llevan meses convencidos de que la transparencia pública en Colombia no se rompe por falta de datos — se rompe porque los datos están escritos en jerga.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TEAM GRID */}
      <section className="bg-background py-16">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TEAM.map((m, i) => (
              <motion.a
                key={m.github}
                href={`https://github.com/${m.github}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-md bg-background p-7 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <div className="pointer-events-none absolute -top-24 -right-24 h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(71,57,130,0.08)_0%,rgba(71,57,130,0)_70%)] transition-transform duration-700 group-hover:scale-[1.4]" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-meta text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-violet)]">
                      {m.track}
                    </span>
                    <h3 className="display-h mt-1 text-[32px] font-light text-[var(--color-ink)]">
                      {m.name}
                    </h3>
                    <p className="mt-1 font-mono text-[12px] text-[var(--color-cement)]">
                      @{m.github}
                    </p>
                  </div>
                  <ExternalLink size={20} className="flex-shrink-0 text-[var(--color-cement)] transition-colors group-hover:text-[var(--color-violet)]" />
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-platinum)] px-3 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-charcoal)]">
                  {m.role}
                </div>

                <p className="mt-4 text-[14px] leading-relaxed text-[var(--color-dusk)]">{m.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-[var(--color-platinum)] py-24 md:py-32">
        <div className="container-page">
          <Reveal>
            <div className="mb-4 section-eyebrow">El recorrido</div>
            <h2 className="display-h mb-12 max-w-[800px] text-[clamp(28px,4vw,46px)] text-[var(--color-ink)]">
              Cómo llegamos hasta acá.
            </h2>
          </Reveal>

          <div className="relative">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-[var(--color-slate)] md:left-[7px]" />
            <ol className="space-y-7">
              {TIMELINE.map((item, i) => (
                <motion.li
                  key={item.date}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative pl-12 md:pl-10"
                >
                  <span className="absolute left-0 top-1.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--color-violet)] ring-4 ring-[var(--color-platinum)]" />
                  <div className="flex items-baseline gap-3">
                    <Calendar size={13} className="text-[var(--color-cement)]" />
                    <p className="font-mono text-[12px] tracking-tight text-[var(--color-violet)]">{item.date}</p>
                  </div>
                  <p className="mt-1.5 max-w-[680px] text-[15px] leading-relaxed text-[var(--color-charcoal)]">{item.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* HACKATHON CONTEXT */}
      <section className="bg-background py-24">
        <div className="container-page">
          <Reveal>
            <div className="rounded-md bg-gradient-to-br from-[var(--color-ink)] to-[var(--color-eggplant)] p-10 text-white shadow-card md:p-14">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-lavender)]/40 bg-white/5 px-3 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-lavender)]">
                <Trophy size={12} />
                Reto · GobIA AUDITOR — SECOP II
              </div>
              <h2 className="display-h mb-5 max-w-[720px] text-[clamp(28px,4vw,42px)] text-white">
                Hackathon Nacional Colombia 5.0 — Day 2.
              </h2>
              <p className="mb-7 max-w-[640px] text-[16px] leading-relaxed text-white/75">
                El reto pedía un agente IA que consuma contratos reales del SECOP II vía API pública, los analice con un LLM y genere un score de riesgo con señales de alerta — usando exclusivamente datos públicos del Estado colombiano.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-md border border-white/12 bg-white/5 p-4">
                  <p className="mb-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-lavender)]">Equipo</p>
                  <p className="text-[14px]">3 a 4 integrantes</p>
                </div>
                <div className="rounded-md border border-white/12 bg-white/5 p-4">
                  <p className="mb-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-lavender)]">Pitch</p>
                  <p className="text-[14px]">Máximo 5 minutos</p>
                </div>
                <div className="rounded-md border border-white/12 bg-white/5 p-4">
                  <p className="mb-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-lavender)]">Datos</p>
                  <p className="text-[14px]">Solo fuentes públicas</p>
                </div>
              </div>

              <p className="mt-7 inline-flex items-center gap-2 text-[12px] text-white/55">
                <MapPin size={13} />
                Bucaramanga · Mayo 2026
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background pb-24">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-[var(--color-slate)] p-7 shadow-card">
              <div>
                <p className="font-meta text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-cement)]">
                  ¿Querés ver el agente?
                </p>
                <p className="mt-2 text-[16px] leading-relaxed text-[var(--color-charcoal)]">
                  Probá la demo en vivo con 3 contratos reales del SECOP de Santander.
                </p>
              </div>
              <Link
                href="/demo"
                className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-white transition-all hover:bg-[var(--color-violet)]"
              >
                Ir a la demo
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
