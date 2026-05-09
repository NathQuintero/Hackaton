import Link from "next/link";
import Image from "next/image";
import { TEAM } from "@/lib/clara-data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-ink)] text-[var(--color-canvas)]">
      <div className="absolute -top-52 -right-52 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(158,145,214,0.10)_0%,rgba(158,145,214,0)_70%)]" />
      <div className="container-page relative pt-24 pb-10">
        <div className="grid grid-cols-1 gap-16 border-b border-white/10 pb-14 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="mb-6 flex items-center gap-3.5">
              <Image
                src="/escudo.png"
                alt="Escudo de Colombia"
                width={38}
                height={38}
                className="object-contain brightness-150 contrast-90"
              />
              <span className="font-display text-[28px] font-medium tracking-tight">CLARA</span>
            </div>
            <p className="mb-6 max-w-[480px] font-display text-[22px] italic font-light leading-snug tracking-tight text-white/85">
              &ldquo;No tomamos decisiones. No juzgamos. Te ayudamos a entender — y te damos herramientas para actuar.&rdquo;
            </p>
            <p className="max-w-[460px] text-sm leading-relaxed text-white/55">
              Contratos en Lenguaje Real y Abierto. Construido con datos exclusivamente públicos del Estado colombiano: SECOP II, RUES y datos.gov.co.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/producto" className="rounded-[3px] border border-white/15 px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-[var(--color-lavender)] hover:text-white">
                Cómo funciona el agente
              </Link>
              <Link href="/demo" className="rounded-[3px] border border-white/15 px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-[var(--color-lavender)] hover:text-white">
                Probar la demo
              </Link>
            </div>
          </div>

          <div>
            <div className="mb-6 inline-flex items-center gap-2.5 font-meta text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-lavender)]">
              <span className="h-px w-7 bg-[var(--color-lavender)]" />
              Equipo Syntax Error
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TEAM.map((m) => (
                <a
                  key={m.github}
                  href={`https://github.com/${m.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-md border border-white/12 p-4 transition-all hover:border-[var(--color-lavender)]/50 hover:bg-[var(--color-lavender)]/5"
                >
                  <p className="mb-1 text-base font-semibold tracking-tight">{m.name}</p>
                  <p className="font-mono text-[11px] text-[var(--color-lavender)]">{m.track} · {m.role}</p>
                  <p className="mt-1 font-mono text-[10px] text-white/40 transition-colors group-hover:text-white/70">@{m.github}</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 font-meta text-[11px] uppercase tracking-[0.14em] text-white/45">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lavender)]" />
            Hackathon Colombia 5.0 · Day 2
          </span>
          <span>Reto · GobIA Auditor SECOP II</span>
          <span>Bucaramanga · 2026</span>
        </div>
      </div>
    </footer>
  );
}
