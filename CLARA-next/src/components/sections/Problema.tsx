"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, FileText, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Problema() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const arrowRotate = useTransform(scrollYProgress, [0.2, 0.6], [0, 360]);

  return (
    <section id="problema" className="bg-background py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="mb-4 section-eyebrow">El problema</div>
          <h2 className="display-h mb-5 max-w-[800px] text-[clamp(34px,5vw,60px)] text-[var(--color-ink)]">
            Los contratos públicos están escritos para que{" "}
            <em className="italic text-[var(--color-violet)]">nadie</em> los entienda.
          </h2>
          <p className="mb-14 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)]">
            El SECOP II publica cada contrato del Estado, pero el lenguaje jurídico vuelve invisible lo que pasa con tu plata. CLARA toma el texto crudo y lo reescribe en español plano — sin perder lo importante, marcando lo que vale la pena revisar.
          </p>
        </Reveal>

        <div ref={sectionRef} className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-[1fr_auto_1fr]">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col rounded-md bg-[#fafafd] p-7 shadow-card"
          >
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-[rgba(113,122,148,0.12)] px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-eggplant)]">
              <FileText size={12} /> Texto SECOP original
            </span>
            <p className="mb-3 font-mono text-[11px] tracking-tight text-[var(--color-cement)]">
              CONTRATO 2026-PS-00712 · Alcaldía Municipal · Modalidad: Contratación Directa
            </p>
            <h3 className="mb-3.5 text-sm font-semibold tracking-tight text-[var(--color-charcoal)]">
              Objeto del contrato
            </h3>
            <p className="rounded-md border-l-2 border-[var(--color-slate)] bg-[rgba(236,237,242,0.55)] p-4 font-mono text-[13px] leading-[1.75] text-[var(--color-dusk)]">
              &quot;Prestar servicios{" "}
              <mark className="rounded-sm bg-[rgba(245,192,192,0.45)] px-1 text-[var(--color-charcoal)]">
                profesionales de apoyo a la gestión
              </mark>{" "}
              en actividades inherentes al fortalecimiento institucional, acompañamiento técnico y demás{" "}
              <mark className="rounded-sm bg-[rgba(245,192,192,0.45)] px-1 text-[var(--color-charcoal)]">
                actuaciones que se requieran
              </mark>{" "}
              por parte de la entidad contratante en el marco del{" "}
              <mark className="rounded-sm bg-[rgba(245,192,192,0.45)] px-1 text-[var(--color-charcoal)]">
                cumplimiento de los objetivos misionales
              </mark>
              , conforme a los lineamientos establecidos por el supervisor designado.&quot;
            </p>
          </motion.div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden items-center md:flex"
          >
            <motion.div
              style={{ rotate: arrowRotate }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-[var(--color-violet)] shadow-card"
            >
              <ArrowRight size={22} />
            </motion.div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative flex flex-col rounded-md border-t-[3px] border-[var(--color-violet)] bg-background p-7 shadow-card"
          >
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-[rgba(71,57,130,0.10)] px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-violet)]">
              <Sparkles size={12} /> CLARA · lenguaje plano
            </span>
            <p className="mb-3 font-mono text-[11px] tracking-tight text-[var(--color-cement)]">
              $48.700.000 COP · 6 meses · 1 contratista
            </p>
            <h3 className="mb-3.5 text-sm font-semibold tracking-tight text-[var(--color-charcoal)]">
              Qué pasa con esta plata
            </h3>
            <div className="space-y-3 text-base leading-relaxed text-[var(--color-ink)]">
              <p>
                La alcaldía contrató a una persona por{" "}
                <strong className="font-semibold">$48.7 millones</strong> para
                &ldquo;ayudar con tareas de la entidad&rdquo; — pero el contrato{" "}
                <strong className="font-semibold">no dice qué tareas</strong>, ni cómo se mide si las cumplió.
              </p>
              <p>
                Esto no significa que sea ilegal, pero sí que{" "}
                <strong className="font-semibold">nadie podría auditarlo</strong>. Por eso CLARA marca este contrato con la señal{" "}
                <span className="ml-0.5 inline-flex items-center gap-1 rounded-full bg-[var(--color-violet)] px-2.5 py-1 align-middle font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  S-1 · Objeto vago
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
