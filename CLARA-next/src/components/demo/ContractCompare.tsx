"use client";

import { motion } from "framer-motion";
import { FileText, Sparkles } from "lucide-react";
import type { MockContract } from "@/lib/clara-data";

const SUSPICIOUS_FRAGMENTS = [
  /apoyo a la gestión/gi,
  /actuaciones que se requieran/gi,
  /cumplimiento de los objetivos misionales/gi,
  /fortalecimiento institucional/gi,
  /demás actividades conexas/gi,
  /procesos misionales/gi,
];

function highlight(text: string): React.ReactNode {
  const parts: Array<{ text: string; mark: boolean }> = [{ text, mark: false }];
  for (const re of SUSPICIOUS_FRAGMENTS) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.mark) continue;
      const m = p.text.match(re);
      if (!m) continue;
      const next: typeof parts = [];
      let cursor = 0;
      for (const match of p.text.matchAll(re)) {
        const idx = match.index ?? 0;
        if (idx > cursor) next.push({ text: p.text.slice(cursor, idx), mark: false });
        next.push({ text: match[0], mark: true });
        cursor = idx + match[0].length;
      }
      if (cursor < p.text.length) next.push({ text: p.text.slice(cursor), mark: false });
      parts.splice(i, 1, ...next);
    }
  }
  return parts.map((p, i) =>
    p.mark ? (
      <mark key={i} className="rounded-sm bg-[rgba(245,192,192,0.5)] px-1 text-[var(--color-charcoal)]">
        {p.text}
      </mark>
    ) : (
      <span key={i}>{p.text}</span>
    )
  );
}

export function ContractCompare({ contract }: { contract: MockContract }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-md bg-[#fafafd] p-6 shadow-card"
      >
        <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[rgba(113,122,148,0.12)] px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-eggplant)]">
          <FileText size={12} /> SECOP original
        </span>
        <p className="mb-3 font-mono text-[11px] text-[var(--color-cement)]">
          {contract.id} · {contract.entidad}
        </p>
        <div className="mb-3 flex flex-wrap gap-2 font-mono text-[11px] text-[var(--color-eggplant)]">
          <span className="rounded bg-white px-2 py-0.5">Modalidad: {contract.modalidad}</span>
          <span className="rounded bg-white px-2 py-0.5">Tipo: {contract.tipo}</span>
        </div>
        <p className="rounded-md border-l-2 border-[var(--color-slate)] bg-[rgba(236,237,242,0.55)] p-4 font-mono text-[12px] leading-[1.7] text-[var(--color-dusk)]">
          {highlight(contract.objetoOriginal)}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="rounded-md border-t-[3px] border-[var(--color-violet)] bg-background p-6 shadow-card"
      >
        <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[rgba(71,57,130,0.10)] px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-violet)]">
          <Sparkles size={12} /> CLARA · lenguaje plano
        </span>
        <p className="mb-3 font-mono text-[11px] text-[var(--color-cement)]">
          ${contract.valorCop.toLocaleString("es-CO")} COP · {contract.duracionMeses} meses · 1 contratista
        </p>
        <p className="mb-2 text-[14px] font-semibold text-[var(--color-charcoal)]">Qué pasa con esta plata</p>
        <p className="text-[15px] leading-relaxed text-[var(--color-ink)]">
          {contract.objetoTraducido}
        </p>
      </motion.div>
    </div>
  );
}
