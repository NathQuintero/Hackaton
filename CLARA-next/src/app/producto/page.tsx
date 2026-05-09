"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Cpu, Database, GitBranch, Layers, Network, Shield, Zap } from "lucide-react";
import { ParticleField } from "@/components/three/ParticleField";
import { AgentArchitecture3D } from "@/components/producto/AgentArchitecture3D";
import { Reveal } from "@/components/ui/Reveal";
import { SECOP_ENDPOINTS, SUB_AGENTS } from "@/lib/clara-data";

export default function ProductoPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-20 pt-32">
        <ParticleField density={700} color="#6f63b7" />
        <div className="container-page relative">
          <Reveal>
            <div className="mb-5 section-eyebrow">El producto</div>
            <h1 className="display-h max-w-[920px] text-[clamp(40px,6vw,76px)] text-[var(--color-ink)]">
              CLARA es un{" "}
              <em className="italic text-[var(--color-violet)]">orquestador agentic</em>, no un prompt.
            </h1>
            <p className="mt-7 max-w-[720px] text-lg leading-relaxed text-[var(--color-dusk)] md:text-xl">
              Un agente principal (MiniMax M2.7) descompone cada pregunta en sub-tareas y despacha sub-agentes especializados que trabajan en paralelo. Cada uno tiene scope acotado, herramientas propias, y devuelve evidencia trazable.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ARQUITECTURA 3D */}
      <section className="relative bg-background pb-24">
        <div className="container-page">
          <Reveal>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-3 section-eyebrow">Arquitectura</div>
                <h2 className="display-h text-[clamp(28px,4vw,46px)] text-[var(--color-ink)]">
                  El orquestador y los 4 sub-agentes.
                </h2>
              </div>
              <p className="max-w-[420px] text-sm leading-relaxed text-[var(--color-dusk)]">
                Renderizado en vivo con three.js. Los sub-agentes orbitan al orquestador — la jerarquía es visual y funcional.
              </p>
            </div>
            <AgentArchitecture3D />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {SUB_AGENTS.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.08}>
                <div className="rounded-md bg-background p-7 shadow-card">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(71,57,130,0.10)] font-display text-base font-medium text-[var(--color-violet)]">
                    {i + 1}
                  </div>
                  <h3 className="display-h mb-2 text-[24px] font-light text-[var(--color-ink)]">
                    {a.name}
                  </h3>
                  <p className="mb-5 text-[15px] leading-relaxed text-[var(--color-dusk)]">
                    {a.purpose}
                  </p>
                  <dl className="space-y-2 border-t border-[var(--color-slate)] pt-4 font-mono text-[12px]">
                    <div>
                      <dt className="inline text-[var(--color-cement)]">in: </dt>
                      <dd className="inline text-[var(--color-charcoal)]">{a.inputs}</dd>
                    </div>
                    <div>
                      <dt className="inline text-[var(--color-cement)]">out: </dt>
                      <dd className="inline text-[var(--color-charcoal)]">{a.outputs}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* POR QUÉ MINIMAX */}
      <section className="bg-[var(--color-platinum)] py-24 md:py-32">
        <div className="container-page">
          <Reveal>
            <div className="mb-4 section-eyebrow">El modelo</div>
            <h2 className="display-h mb-5 max-w-[800px] text-[clamp(28px,4vw,46px)] text-[var(--color-ink)]">
              Por qué <em className="italic text-[var(--color-violet)]">MiniMax M2.7</em>.
            </h2>
            <p className="mb-12 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)]">
              No es la decisión obvia. La elegimos por 4 razones medibles, no por marketing.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Layers, num: "97%", label: "Skill adherence", body: "En 40 skills complejos (>2000 tokens). Outputs estructurados consistentes." },
              { icon: Cpu, num: "1495", label: "GDPval-AA ELO", body: "Mejor open-source en delivery end-to-end. Arquitectura Agent Teams nativa." },
              { icon: Network, num: "100%", label: "Compat Anthropic SDK", body: "3 env vars y todo el ecosistema Claude funciona. Cero refactor." },
              { icon: Zap, num: "$0.30", label: "Costo / 1M tokens", body: "Permite auditar miles de contratos en demo sin reventar presupuesto." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={i * 0.08}>
                  <div className="rounded-md bg-background p-6 shadow-card">
                    <Icon size={22} className="mb-4 text-[var(--color-violet)]" />
                    <div className="display-h text-[40px] font-light leading-none text-[var(--color-ink)]">
                      {item.num}
                    </div>
                    <div className="mt-3 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-cement)]">
                      {item.label}
                    </div>
                    <p className="mt-3 text-[13px] leading-relaxed text-[var(--color-dusk)]">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENDPOINTS SECOP */}
      <section className="bg-background py-24 md:py-32">
        <div className="container-page">
          <Reveal>
            <div className="mb-4 section-eyebrow">Las herramientas</div>
            <h2 className="display-h mb-5 max-w-[800px] text-[clamp(28px,4vw,46px)] text-[var(--color-ink)]">
              <em className="italic text-[var(--color-violet)]">18 endpoints</em> production-ready sobre el SECOP II.
            </h2>
            <p className="mb-12 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)]">
              El equipo cargó 5.6M filas históricas + 1M del 2026 en Postgres 16, y expuso 18 endpoints como tools que el orquestador invoca para nunca alucinar números.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SECOP_ENDPOINTS.map((endpoint, i) => (
              <motion.div
                key={endpoint.path}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.45, delay: (i % 9) * 0.04, ease: "easeOut" }}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                className="group rounded-md border border-[var(--color-slate)] bg-background p-4 transition-all hover:border-[var(--color-violet)] hover:shadow-violet-ring"
              >
                <code className="block font-mono text-[12px] leading-snug text-[var(--color-violet)] group-hover:text-[var(--color-eggplant)]">
                  GET {endpoint.path}
                </code>
                <p className="mt-1 text-[12px] leading-snug text-[var(--color-dusk)]">
                  {endpoint.purpose}
                </p>
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center gap-4 rounded-md border border-[var(--color-slate)] bg-[var(--color-platinum)] p-5">
              <Database size={20} className="text-[var(--color-violet)]" />
              <code className="font-mono text-[13px] text-[var(--color-charcoal)]">
                api-ronda2.tikno.pro
              </code>
              <span className="font-mono text-[11px] text-[var(--color-cement)]">
                · Postgres 16 · Coolify · Cloudflare Tunnel
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#16a34a]/10 px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-[#16a34a]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#16a34a]" />
                Live
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STACK */}
      <section className="bg-[var(--color-platinum)] py-24 md:py-32">
        <div className="container-page">
          <Reveal>
            <div className="mb-4 section-eyebrow">Stack</div>
            <h2 className="display-h mb-12 max-w-[800px] text-[clamp(28px,4vw,46px)] text-[var(--color-ink)]">
              Solo lo que necesita estar.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { icon: GitBranch, title: "TypeScript + Claude Agent SDK", body: "Tipos fuertes con Zod schemas garantizan JSON válido para frontend. Sub-agents, hooks, MCP, tool use, permissions: todo nativo." },
              { icon: Database, title: "Postgres 16 + FastAPI", body: "5.6M filas históricas + 1M del 2026 en Postgres con índices GIN tsvector spanish. ETL COPY FROM STDIN a ~120k rows/sec." },
              { icon: Shield, title: "Solo datos públicos", body: "SECOP II vía datos.gov.co, RUES para validación de NIT, DANE para cruce sectorial. Cero scraping no consentido." },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.1}>
                  <div className="h-full rounded-md bg-background p-7 shadow-card">
                    <Icon size={26} className="mb-5 text-[var(--color-violet)]" />
                    <h3 className="mb-3 text-[18px] font-semibold tracking-tight text-[var(--color-ink)]">
                      {s.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[var(--color-dusk)]">{s.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[var(--color-slate)] bg-background p-7 shadow-card">
              <div>
                <p className="font-meta text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-cement)]">
                  Siguiente
                </p>
                <p className="mt-2 max-w-[520px] text-[16px] leading-relaxed text-[var(--color-charcoal)]">
                  Mirá cómo el orquestador analiza un contrato real del SECOP en menos de 30 segundos.
                </p>
              </div>
              <Link
                href="/demo"
                className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-canvas)] transition-all hover:bg-[var(--color-violet)]"
              >
                Ver el agente en vivo
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
