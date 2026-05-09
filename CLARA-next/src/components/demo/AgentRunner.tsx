"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, Sparkles } from "lucide-react";
import { type MockContract } from "@/lib/clara-data";

type Stage = {
  id: string;
  agent: "Orquestador" | "Traductor" | "Analizador" | "Recomendador";
  message: string;
  durationMs: number;
};

const buildStages = (contract: MockContract): Stage[] => [
  { id: "fetch", agent: "Orquestador", message: `Trayendo contrato ${contract.id} desde api-ronda2.tikno.pro...`, durationMs: 900 },
  { id: "parse", agent: "Orquestador", message: `Parseando 84 campos del SECOP. Despachando sub-agentes...`, durationMs: 700 },
  { id: "translate", agent: "Traductor", message: `Reescribiendo el objeto del contrato en español plano...`, durationMs: 1400 },
  { id: "analyze-1", agent: "Analizador", message: `Escaneando objeto vs patrones de "objeto vago" → match con %apoyo%gesti%n%`, durationMs: 1200 },
  { id: "analyze-2", agent: "Analizador", message: `Buscando contratista en otras entidades del departamento...`, durationMs: 1100 },
  ...(contract.comparativo
    ? [{ id: "analyze-3" as const, agent: "Analizador" as const, message: `Comparando valor contra municipios vecinos del mismo tipo...`, durationMs: 1000 }]
    : []),
  { id: "recommend", agent: "Recomendador", message: `Generando derecho de petición personalizado con datos del contrato...`, durationMs: 1300 },
  { id: "done", agent: "Orquestador", message: `Listo. Ensamblando salida ciudadana.`, durationMs: 600 },
];

export function AgentRunner({ contract, onComplete }: { contract: MockContract; onComplete: () => void }) {
  const stages = buildStages(contract);
  const [activeIdx, setActiveIdx] = useState(0);
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  useEffect(() => {
    setActiveIdx(0);
    setCompleted(new Set());
  }, [contract.id]);

  useEffect(() => {
    if (activeIdx >= stages.length) {
      onComplete();
      return;
    }
    const stage = stages[activeIdx];
    const timer = setTimeout(() => {
      setCompleted((prev) => new Set(prev).add(stage.id));
      setActiveIdx((i) => i + 1);
    }, stage.durationMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx, contract.id]);

  const agentColor = (agent: Stage["agent"]) => {
    switch (agent) {
      case "Orquestador": return "var(--color-violet)";
      case "Traductor": return "var(--color-lavender)";
      case "Analizador": return "var(--color-sunset)";
      case "Recomendador": return "var(--color-indigo)";
    }
  };

  return (
    <div className="rounded-md border border-[var(--color-slate)] bg-background shadow-card">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--color-slate)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Sparkles size={16} className="text-[var(--color-violet)]" />
          <span className="font-meta text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-eggplant)]">
            CLARA · agente trabajando
          </span>
        </div>
        <div className="font-mono text-[11px] text-[var(--color-cement)]">
          {Math.min(activeIdx, stages.length)}/{stages.length} pasos
        </div>
      </div>

      <ol className="space-y-1 p-5 max-h-[400px] overflow-y-auto scrollbar-thin">
        <AnimatePresence initial={false}>
          {stages.slice(0, activeIdx + 1).map((stage, i) => {
            const isActive = i === activeIdx;
            const isDone = completed.has(stage.id);
            return (
              <motion.li
                key={stage.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-3 rounded-md p-2.5"
              >
                <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center">
                  {isDone ? (
                    <Check size={14} className="text-[#16a34a]" strokeWidth={3} />
                  ) : isActive ? (
                    <Loader2 size={14} className="animate-spin text-[var(--color-violet)]" />
                  ) : null}
                </div>
                <div className="flex-1">
                  <span
                    className="mr-2 inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white"
                    style={{ backgroundColor: agentColor(stage.agent) }}
                  >
                    {stage.agent}
                  </span>
                  <span className={`font-mono text-[12.5px] leading-snug ${isDone ? "text-[var(--color-dusk)]" : "text-[var(--color-charcoal)]"}`}>
                    {stage.message}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
    </div>
  );
}
