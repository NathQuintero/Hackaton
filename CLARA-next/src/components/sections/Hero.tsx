"use client";

import Link from "next/link";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { ParticleField } from "@/components/three/ParticleField";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
      <ParticleField density={1100} color="#9e91d6" />

      {/* Soft glows */}
      <div className="pointer-events-none absolute -top-32 -right-44 h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(158,145,214,0.18)_0%,rgba(158,145,214,0)_70%)]" />
      <div className="pointer-events-none absolute -bottom-44 -left-32 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,192,192,0.14)_0%,rgba(245,192,192,0)_70%)]" />

      <div className="container-page relative mx-auto max-w-[980px] text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[rgba(49,38,59,0.18)] bg-[rgba(255,252,252,0.7)] py-1.5 pl-1.5 pr-3.5 backdrop-blur-md"
        >
          <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--color-violet)] font-display text-[11px] font-medium text-white">C</span>
          <span className="font-meta text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-eggplant)]">
            Hackathon Colombia 5.0 · Equipo Syntax Error
          </span>
        </motion.div>

        <h1 className="display-h mb-7 text-[clamp(40px,7vw,88px)] text-[var(--color-ink)]">
          <ReactTyped
            strings={[
              "¿En qué se gasta tu plata?",
              "¿Quién contrata en tu municipio?",
              "¿Por qué tu calle sigue sin pavimentar?",
              "¿En qué se gasta tu plata?",
            ]}
            typeSpeed={55}
            backSpeed={25}
            backDelay={2400}
            startDelay={400}
            loop
            smartBackspace
            cursorChar="|"
            className="text-[var(--color-ink)]"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)] md:text-xl"
        >
          <strong className="font-semibold text-[var(--color-ink)]">CLARA</strong>{" "}
          traduce los contratos del SECOP a lenguaje que cualquier ciudadano entiende. Te muestra los riesgos, los compara con tus vecinos y te entrega una <em className="italic">ruta de acción</em> concreta.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-3.5"
        >
          <Link
            href="/demo"
            className="group inline-flex items-center gap-2.5 rounded-[3px] bg-[var(--color-ink)] px-5 py-3.5 text-sm font-medium text-[var(--color-canvas)] transition-all hover:-translate-y-0.5 hover:bg-[var(--color-eggplant)] hover:shadow-violet-ring"
          >
            <Sparkles size={16} />
            Ver el agente en vivo
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#problema"
            className="inline-flex items-center gap-2.5 rounded-[3px] border border-[var(--color-eggplant)] bg-transparent px-5 py-3.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-platinum)]"
          >
            Por qué importa
            <ArrowDown size={16} />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-16 flex flex-wrap justify-center gap-x-9 gap-y-3 font-meta text-[11px] uppercase tracking-[0.12em] text-[var(--color-cement)]"
        >
          {["SECOP II en vivo", "47.128 contratos", "Santander · 2026-05-06"].map((label) => (
            <span key={label} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-violet)]" />
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
