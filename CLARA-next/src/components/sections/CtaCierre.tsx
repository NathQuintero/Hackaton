"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function CtaCierre() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-md bg-gradient-to-br from-[var(--color-violet)] to-[var(--color-eggplant)] p-10 md:p-16">
            {/* Decorative grid */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]" aria-hidden>
              <defs>
                <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-pattern)" />
            </svg>

            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="pointer-events-none absolute -top-32 -right-32 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(245,192,192,0.25)_0%,rgba(245,192,192,0)_70%)]"
            />

            <div className="relative max-w-[640px]">
              <div className="mb-4 font-meta text-[11px] font-bold uppercase tracking-[0.22em] text-white/65">
                Listo para verlo en acción
              </div>
              <h2 className="display-h mb-5 text-[clamp(32px,4.5vw,56px)] text-white">
                Mirá cómo CLARA analiza un contrato real.
              </h2>
              <p className="mb-9 text-lg leading-relaxed text-white/80">
                3 contratos reales del SECOP de Santander. Vas a ver el agente leer el texto, detectar las señales, comparar valores y armar el derecho de petición — todo en menos de 30 segundos.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  href="/demo"
                  className="group inline-flex items-center gap-2.5 rounded-[3px] bg-white px-5 py-3.5 text-sm font-semibold text-[var(--color-violet)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-platinum)]"
                >
                  <PlayCircle size={18} />
                  Ver demo en vivo
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/producto"
                  className="inline-flex items-center gap-2.5 rounded-[3px] border border-white/30 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Conocer el agente
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
