"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, FileQuestion, Users, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SIGNALS, type Signal } from "@/lib/clara-data";

const ICONS = {
  "file-question": FileQuestion,
  users: Users,
  "trending-up": TrendingUp,
} as const;

export function Senales() {
  return (
    <section id="senales" className="bg-background py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="mb-4 section-eyebrow">Las 3 señales</div>
          <h2 className="display-h mb-5 max-w-[800px] text-[clamp(34px,5vw,60px)] text-[var(--color-ink)]">
            CLARA no opina. <em className="italic text-[var(--color-violet)]">Detecta.</em>
          </h2>
          <p className="mb-14 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)]">
            Tres patrones que el equipo validó cuantitativamente sobre los 47.128 contratos de Santander. Cuando las tres coinciden en el mismo contrato, CLARA lo prioriza para auditoría ciudadana.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SIGNALS.map((signal, i) => (
            <SignalCard key={signal.id} signal={signal} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SignalCard({ signal, index }: { signal: Signal; index: number }) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[signal.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      onClick={() => setOpen((v) => !v)}
      className="group flex cursor-pointer flex-col rounded-md bg-background p-7 shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="mb-4 font-mono text-[11px] tracking-tight text-[var(--color-violet)]">
        SEÑAL · {signal.id}
      </div>
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(71,57,130,0.08)] text-[var(--color-violet)]">
        <Icon size={22} />
      </div>
      <h3 className="display-h mb-3 text-[28px] font-light text-[var(--color-ink)]">
        {signal.name}
      </h3>
      <p className="mb-5 text-[15px] leading-relaxed text-[var(--color-dusk)]">
        {signal.description}
      </p>

      <div className="mt-auto rounded-md border-l-2 border-[var(--color-violet)] bg-[var(--color-platinum)] p-4">
        <span className="mb-2 block font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-cement)]">
          {signal.example.label}
        </span>
        <p className="text-[14px] leading-snug text-[var(--color-charcoal)]">
          {signal.example.text}
        </p>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 18 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--color-slate)] pt-5 text-[14px] leading-relaxed text-[var(--color-dusk)]">
              <p className="mb-3">
                <strong className="text-[var(--color-charcoal)]">Cómo lo detecta:</strong>{" "}
                <code className="rounded bg-[var(--color-platinum)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--color-charcoal)]">
                  {signal.detection}
                </code>
              </p>
              <p>
                <strong className="text-[var(--color-charcoal)]">Lo que oirías de CLARA:</strong>{" "}
                <em className="italic">&ldquo;{signal.citizenOutput}&rdquo;</em>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-violet)]"
      >
        {open ? "Ocultar detalle" : "Ver cómo se detecta"}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown size={16} />
        </motion.span>
      </button>
    </motion.article>
  );
}
