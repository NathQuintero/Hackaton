"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Play, RotateCw } from "lucide-react";
import { ParticleField } from "@/components/three/ParticleField";
import { Reveal } from "@/components/ui/Reveal";
import { AgentRunner } from "@/components/demo/AgentRunner";
import { ContractCompare } from "@/components/demo/ContractCompare";
import { SignalBadges } from "@/components/demo/SignalBadges";
import { DerechoPeticion } from "@/components/demo/DerechoPeticion";
import { MOCK_CONTRACTS } from "@/lib/clara-data";

type Phase = "idle" | "running" | "done";

export default function DemoPage() {
  const [contractIdx, setContractIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const contract = MOCK_CONTRACTS[contractIdx];

  const start = () => setPhase("running");
  const reset = () => {
    setPhase("idle");
  };

  const pickContract = (i: number) => {
    setContractIdx(i);
    setPhase("idle");
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-12 pt-32">
        <ParticleField density={500} color="#9e91d6" />
        <div className="container-page relative">
          <Reveal>
            <div className="mb-5 section-eyebrow">Demo en vivo</div>
            <h1 className="display-h max-w-[920px] text-[clamp(38px,5.5vw,68px)] text-[var(--color-ink)]">
              Mirá a CLARA leer un contrato real{" "}
              <em className="italic text-[var(--color-violet)]">en vivo</em>.
            </h1>
            <p className="mt-6 max-w-[720px] text-lg leading-relaxed text-[var(--color-dusk)]">
              3 contratos reales del SECOP de Santander. Elegí uno y mirá los 4 sub-agentes trabajar — traducir, detectar señales, comparar valores y armar el derecho de petición. Datos hardcoded del snapshot 2026-05-06; en producción CLARA consume <code className="rounded bg-[var(--color-platinum)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--color-charcoal)]">api-ronda2.tikno.pro</code>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SELECTOR + CONTROLS */}
      <section className="bg-background pb-12">
        <div className="container-page">
          <Reveal>
            <div className="mb-3 font-meta text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-cement)]">
              Elegí un contrato
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {MOCK_CONTRACTS.map((c, i) => {
                const active = i === contractIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => pickContract(i)}
                    className={`group rounded-md p-5 text-left transition-all ${
                      active
                        ? "border-2 border-[var(--color-violet)] bg-[rgba(71,57,130,0.04)] shadow-violet-ring"
                        : "border border-[var(--color-slate)] bg-background hover:border-[var(--color-violet)] hover:shadow-card"
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <Building2 size={16} className={active ? "text-[var(--color-violet)]" : "text-[var(--color-cement)]"} />
                      <span className="font-mono text-[11px] tracking-tight text-[var(--color-cement)]">
                        {c.id}
                      </span>
                    </div>
                    <p className="mb-2 text-[14px] font-semibold leading-snug text-[var(--color-ink)]">
                      {c.entidad}
                    </p>
                    <p className="font-mono text-[12px] text-[var(--color-dusk)]">
                      {c.contratista} · ${c.valorCop.toLocaleString("es-CO")}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {c.signals.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-[var(--color-violet)] px-2 py-0.5 font-meta text-[9px] font-bold uppercase tracking-[0.14em] text-white"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {phase === "idle" && (
                <button
                  onClick={start}
                  className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-canvas)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-violet)]"
                >
                  <Play size={16} />
                  Analizar este contrato
                </button>
              )}
              {phase !== "idle" && (
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-[3px] border border-[var(--color-eggplant)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-platinum)]"
                >
                  <RotateCw size={14} />
                  Reiniciar
                </button>
              )}
              <p className="font-mono text-[11px] text-[var(--color-cement)]">
                {phase === "idle" && "Listo para analizar"}
                {phase === "running" && "Analizando — los sub-agentes están trabajando"}
                {phase === "done" && "Análisis completo"}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUTPUT */}
      <AnimatePresence mode="wait">
        {phase !== "idle" && (
          <motion.section
            key={`${contract.id}-${phase}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[var(--color-platinum)] py-16"
          >
            <div className="container-page space-y-10">
              <AgentRunner contract={contract} onComplete={() => setPhase("done")} />

              {phase === "done" && (
                <>
                  <div>
                    <Reveal>
                      <div className="mb-3 section-eyebrow">Salida 1 · Traducción</div>
                      <h2 className="display-h mb-7 text-[clamp(26px,3.5vw,40px)] text-[var(--color-ink)]">
                        El contrato en SECOP vs en lenguaje plano.
                      </h2>
                    </Reveal>
                    <ContractCompare contract={contract} />
                  </div>

                  <div>
                    <Reveal>
                      <div className="mb-3 section-eyebrow">Salida 2 · Señales</div>
                      <h2 className="display-h mb-7 text-[clamp(26px,3.5vw,40px)] text-[var(--color-ink)]">
                        Las 3 señales — qué se disparó.
                      </h2>
                    </Reveal>
                    <SignalBadges contract={contract} />
                  </div>

                  <div>
                    <Reveal>
                      <div className="mb-3 section-eyebrow">Salida 3 · Acción</div>
                      <h2 className="display-h mb-7 text-[clamp(26px,3.5vw,40px)] text-[var(--color-ink)]">
                        Tu derecho de petición listo para firmar.
                      </h2>
                    </Reveal>
                    <DerechoPeticion contract={contract} />
                  </div>
                </>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* DISCLAIMER */}
      <section className="bg-background py-16">
        <div className="container-page">
          <div className="rounded-md border border-[var(--color-slate)] bg-[var(--color-platinum)] p-6 text-[13px] leading-relaxed text-[var(--color-dusk)]">
            <p className="mb-2 font-meta text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-eggplant)]">
              Aclaración
            </p>
            <p>
              Esta demo simula localmente las llamadas al orquestador con datos pre-grabados de 3 contratos reales del SECOP II (Santander, snapshot 2026-05-06). En producción, CLARA consume el endpoint <code className="rounded bg-background px-1.5 py-0.5 font-mono">POST /audit</code> que despacha el swarm contra <code className="rounded bg-background px-1.5 py-0.5 font-mono">api-ronda2.tikno.pro</code> en vivo. Los entregables (traducción, señales, derecho de petición) tienen el formato exacto del agente real.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
