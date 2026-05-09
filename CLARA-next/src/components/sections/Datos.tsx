"use client";

import { useEffect, useRef } from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { SANTANDER_KPIS } from "@/lib/clara-data";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const VIOLET = "#473982";
const VIOLET_LIGHT = "#9e91d6";
const PLATINUM = "#ecedf2";
const INK = "#01011b";
const SLATE = "#dbd7da";
const MUTED = "#717a94";

export function Datos() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ChartJS.defaults.font.family = "Inter, system-ui, sans-serif";
    ChartJS.defaults.font.size = 12;
    ChartJS.defaults.color = MUTED;
  }, []);

  const donutData = {
    labels: ["Prestación de servicios", "Otros tipos"],
    datasets: [
      {
        data: [SANTANDER_KPIS.prestacionServiciosPct, 100 - SANTANDER_KPIS.prestacionServiciosPct],
        backgroundColor: [VIOLET, PLATINUM],
        borderColor: "#fffcfc",
        borderWidth: 4,
        hoverOffset: 8,
      },
    ],
  };

  const barData = {
    labels: ["Contratación Directa", "Otras modalidades"],
    datasets: [
      {
        data: [SANTANDER_KPIS.contratacionDirectaPct, 100 - SANTANDER_KPIS.contratacionDirectaPct],
        backgroundColor: [VIOLET, VIOLET_LIGHT],
        borderRadius: 4,
        borderSkipped: false,
        barThickness: 36,
      },
    ],
  };

  return (
    <section id="datos" ref={sectionRef} className="bg-[var(--color-platinum)] py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <div className="mb-4 section-eyebrow">Los datos</div>
          <h2 className="display-h mb-5 max-w-[800px] text-[clamp(34px,5vw,60px)] text-[var(--color-ink)]">
            Santander en números <em className="italic text-[var(--color-violet)]">reales</em>.
          </h2>
          <p className="mb-14 max-w-[680px] text-lg leading-relaxed text-[var(--color-dusk)]">
            Snapshot 2026-05-06 del SECOP II. Estos no son números promocionales: son los que CLARA usa para detectar las señales y calcular comparaciones entre municipios.
          </p>
        </Reveal>

        <div className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={0}>
            <KpiCard
              value={
                <Counter to={SANTANDER_KPIS.contratos} format="thousands" />
              }
              label="Contratos en Santander"
              detail="197 entidades públicas · 27.412 contratistas únicos"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <KpiCard
              value={
                <span className="flex items-baseline gap-1.5">
                  <span>$</span>
                  <Counter to={SANTANDER_KPIS.valorBillonesCop} decimals={2} />
                  <span className="font-sans text-base font-normal tracking-tight text-[var(--color-eggplant)]">
                    billones COP
                  </span>
                </span>
              }
              label="Valor total contratado"
              detail="Equivale al presupuesto anual de varios municipios"
            />
          </Reveal>
          <Reveal delay={0.16}>
            <KpiCard
              value={
                <span className="flex items-baseline gap-1.5">
                  <Counter to={SANTANDER_KPIS.prestacionServiciosPct} decimals={2} />
                  <span className="font-sans text-base font-normal tracking-tight text-[var(--color-eggplant)]">%</span>
                </span>
              }
              label="Prestación de servicios"
              detail="41.006 contratos — el formato más opaco del SECOP"
            />
          </Reveal>
          <Reveal delay={0.24}>
            <KpiCard
              value={
                <Counter to={SANTANDER_KPIS.contratistasMultiEntidad} format="thousands" />
              }
              label="Contratistas multi-entidad"
              detail="Aparecen simultáneamente en 3+ entidades"
            />
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="rounded-md bg-background p-7 shadow-card">
              <h3 className="text-base font-semibold tracking-tight text-[var(--color-charcoal)]">
                Tipos de contrato — Santander
              </h3>
              <p className="mb-5 mt-1 text-[13px] text-[var(--color-dusk)]">
                El 87% son prestación de servicios. Es el formato más usado y el más difícil de fiscalizar.
              </p>
              <div className="relative h-[280px]">
                <Doughnut
                  data={donutData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: "68%",
                    animation: { animateRotate: true, duration: 1400, easing: "easeOutQuart" },
                    plugins: {
                      legend: {
                        position: "bottom",
                        labels: { boxWidth: 10, boxHeight: 10, padding: 16, color: INK, font: { size: 12, weight: 500 } },
                      },
                      tooltip: {
                        backgroundColor: INK,
                        titleColor: "#fffcfc",
                        bodyColor: "#fffcfc",
                        padding: 12,
                        borderColor: VIOLET,
                        borderWidth: 1,
                        displayColors: false,
                        callbacks: { label: (c) => ` ${c.label}: ${c.parsed}%` },
                      },
                    },
                  }}
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-md bg-background p-7 shadow-card">
              <h3 className="text-base font-semibold tracking-tight text-[var(--color-charcoal)]">
                Modalidad de selección
              </h3>
              <p className="mb-5 mt-1 text-[13px] text-[var(--color-dusk)]">
                4 de cada 5 contratos se firman por contratación directa: sin licitación pública.
              </p>
              <div className="relative h-[280px]">
                <Bar
                  data={barData}
                  options={{
                    indexAxis: "y" as const,
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: { duration: 1400, easing: "easeOutQuart" },
                    scales: {
                      x: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: SLATE },
                        ticks: { callback: (v) => v + "%", color: MUTED, font: { size: 11 } },
                        border: { display: false },
                      },
                      y: {
                        grid: { display: false },
                        ticks: { color: INK, font: { size: 13, weight: 500 } },
                        border: { display: false },
                      },
                    },
                    plugins: {
                      legend: { display: false },
                      tooltip: {
                        backgroundColor: INK,
                        titleColor: "#fffcfc",
                        bodyColor: "#fffcfc",
                        padding: 12,
                        borderColor: VIOLET,
                        borderWidth: 1,
                        displayColors: false,
                        callbacks: { label: (c) => ` ${c.parsed.x}% de los contratos` },
                      },
                    },
                  }}
                />
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-8 text-right font-mono text-[11px] text-[var(--color-cement)]">
          Fuente · SECOP II · datos.gov.co · snapshot 2026-05-06
        </p>
      </div>
    </section>
  );
}

function KpiCard({ value, label, detail }: { value: React.ReactNode; label: string; detail: string }) {
  return (
    <div className="relative overflow-hidden rounded-md bg-background p-6 shadow-card">
      <span className="absolute inset-y-0 left-0 w-[3px] bg-[var(--color-violet)]" />
      <div className="font-display text-[clamp(36px,4.5vw,56px)] font-light leading-none tracking-tight text-[var(--color-ink)]">
        {value}
      </div>
      <div className="mt-3.5 font-meta text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-cement)]">
        {label}
      </div>
      <div className="mt-1.5 text-[13px] leading-snug text-[var(--color-dusk)]">{detail}</div>
    </div>
  );
}
