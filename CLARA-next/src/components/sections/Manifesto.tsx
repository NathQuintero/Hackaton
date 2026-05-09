"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS = [
  {
    eyebrow: "Solo datos públicos",
    title: "Trabajamos con SECOP II, RUES y datos.gov.co.",
    body: "Nada es scraping ni leaks. Si el dato no es público y verificable, CLARA no lo usa.",
  },
  {
    eyebrow: "El modelo no inventa números",
    title: "Las cifras vienen siempre del API, nunca del LLM.",
    body: "El swarm consulta tools deterministas para cada cifra. El modelo solo traduce y explica.",
  },
  {
    eyebrow: "Cero juicio",
    title: "CLARA no acusa. Te pasa la información para que decidas.",
    body: "El output incluye señales y evidencia, no veredictos. La acción ciudadana queda en tus manos.",
  },
];

export function Manifesto() {
  return (
    <section id="manifiesto" className="relative overflow-hidden bg-[var(--color-ink)] py-24 text-[var(--color-canvas)] md:py-32">
      <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(158,145,214,0.18)_0%,rgba(158,145,214,0)_70%)]" />

      <div className="container-page relative">
        <Reveal>
          <div className="mb-4 inline-flex items-center gap-2.5 font-meta text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-lavender)]">
            <span className="h-px w-7 bg-[var(--color-lavender)]" />
            Manifiesto
          </div>
          <h2 className="display-h mb-5 max-w-[920px] text-[clamp(34px,5vw,60px)]">
            CLARA no es un dashboard.{" "}
            <em className="italic text-[var(--color-lavender)]">Es una promesa.</em>
          </h2>
          <p className="mb-16 max-w-[680px] text-lg leading-relaxed text-white/65">
            Tres principios no negociables. Si alguno se rompe, no es CLARA — es otra cosa.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-px bg-white/12 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.eyebrow}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[var(--color-ink)] p-7"
            >
              <div className="mb-3 font-mono text-[11px] tracking-tight text-[var(--color-lavender)]">
                0{i + 1} · {p.eyebrow}
              </div>
              <h3 className="display-h mb-3 text-[24px] font-light text-white">{p.title}</h3>
              <p className="text-[14px] leading-relaxed text-white/55">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
