"use client";

import { motion } from "framer-motion";
import { FileQuestion, Users, TrendingUp } from "lucide-react";
import type { MockContract } from "@/lib/clara-data";
import { SIGNALS } from "@/lib/clara-data";

const ICONS = { "S-1": FileQuestion, "S-2": Users, "S-3": TrendingUp } as const;

export function SignalBadges({ contract }: { contract: MockContract }) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {SIGNALS.map((signal, i) => {
        const triggered = contract.signals.includes(signal.id);
        const Icon = ICONS[signal.id];
        return (
          <motion.div
            key={signal.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.12 }}
            className={`relative overflow-hidden rounded-md p-5 shadow-card transition-all ${
              triggered
                ? "border border-[var(--color-violet)] bg-gradient-to-br from-[rgba(71,57,130,0.06)] to-transparent"
                : "border border-[var(--color-slate)] bg-background opacity-50"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-tight text-[var(--color-violet)]">
                {signal.id}
              </span>
              <Icon size={18} className={triggered ? "text-[var(--color-violet)]" : "text-[var(--color-cement)]"} />
            </div>
            <h4 className="mb-1.5 font-display text-[20px] font-light leading-tight text-[var(--color-ink)]">
              {signal.name}
            </h4>
            <p className="mb-3 text-[13px] leading-snug text-[var(--color-dusk)]">{signal.short}</p>

            {triggered && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-md bg-[var(--color-platinum)] p-3 text-[12.5px] leading-snug text-[var(--color-charcoal)]"
              >
                {signal.id === "S-2" && contract.multiEntidad && (
                  <>
                    <strong className="text-[var(--color-violet)]">{contract.contratista}</strong>{" "}
                    aparece en <strong>{contract.multiEntidad.entidades} entidades</strong> distintas con{" "}
                    <strong>{contract.multiEntidad.contratos} contratos</strong> activos.
                  </>
                )}
                {signal.id === "S-1" && (
                  <>
                    El objeto matchea patrones de <strong>&ldquo;apoyo a la gestión&rdquo;</strong>. No hay entregables medibles.
                  </>
                )}
                {signal.id === "S-3" && contract.comparativo && (
                  <>
                    Tu municipio paga{" "}
                    <strong className="text-[var(--color-violet)]">
                      ${contract.comparativo.tuMunicipio.toLocaleString("es-CO")}
                    </strong>
                    . El vecino paga{" "}
                    <strong>${contract.comparativo.vecino.toLocaleString("es-CO")}</strong>. Diferencia{" "}
                    <strong className="text-[var(--color-sunset)]">
                      +{contract.comparativo.diferenciaPct}%
                    </strong>
                    .
                  </>
                )}
              </motion.div>
            )}

            {!triggered && (
              <div className="rounded-md border border-dashed border-[var(--color-slate)] p-3 text-[12.5px] text-[var(--color-cement)]">
                No disparada en este contrato.
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
