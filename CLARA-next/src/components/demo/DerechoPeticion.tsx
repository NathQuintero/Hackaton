"use client";

import { motion } from "framer-motion";
import { Download, Copy, Check } from "lucide-react";
import { useState } from "react";
import type { MockContract } from "@/lib/clara-data";

const buildPetition = (contract: MockContract) => `Bucaramanga, 09 de mayo de 2026

Señor(a) Representante Legal
${contract.entidad}
NIT: ${contract.nit}

REF: DERECHO DE PETICIÓN — Solicitud de información sobre contrato ${contract.id}

Respetado(a) señor(a):

En ejercicio del derecho fundamental de petición consagrado en el artículo 23 de la Constitución Política de Colombia y desarrollado por la Ley 1755 de 2015, atentamente solicito a su despacho la siguiente información sobre el contrato suscrito por la entidad que usted representa:

DATOS DEL CONTRATO
- Número: ${contract.id}
- Modalidad: ${contract.modalidad}
- Tipo: ${contract.tipo}
- Valor: $${contract.valorCop.toLocaleString("es-CO")} COP
- Duración: ${contract.duracionMeses} meses
- Contratista: ${contract.contratista}
- Documento del proveedor: ${contract.documentoProveedor}

OBJETO TEXTUAL DEL CONTRATO
"${contract.objetoOriginal}"

PETICIONES CONCRETAS
1. Solicito copia íntegra del contrato y sus anexos técnicos.
2. Solicito el cronograma de entregables específicos pactados con el contratista, así como los informes de supervisión presentados a la fecha.
3. Solicito la justificación técnica y jurídica de la modalidad de selección utilizada (${contract.modalidad}).
${contract.signals.includes("S-2") && contract.multiEntidad ? `4. Solicito información sobre los criterios aplicados para seleccionar a ${contract.contratista}, considerando que actualmente tiene ${contract.multiEntidad.contratos} contratos activos en ${contract.multiEntidad.entidades} entidades públicas distintas según el SECOP II.` : ""}${contract.signals.includes("S-3") && contract.comparativo ? `\n5. Solicito sustento del valor pactado, considerando que entidades vecinas del mismo departamento contratan servicios equivalentes por valores promedio inferiores en aproximadamente ${contract.comparativo.diferenciaPct}%.` : ""}

NOTIFICACIONES
Recibiré respuesta al correo electrónico [TU_CORREO] o a la dirección [TU_DIRECCIÓN].

Atentamente,

[NOMBRE COMPLETO]
C.C. [NÚMERO]
Tel: [TU_TELÉFONO]

—
Generado por CLARA · Contratos en Lenguaje Real y Abierto
Fundamento: Constitución Política Art. 23 · Ley 1755 de 2015 · Ley 80 de 1993 · Ley 1474 de 2011`;

export function DerechoPeticion({ contract }: { contract: MockContract }) {
  const [copied, setCopied] = useState(false);
  const text = buildPetition(contract);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const onDownload = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `derecho-peticion-${contract.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="overflow-hidden rounded-md border border-[var(--color-slate)] bg-background shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-slate)] bg-[var(--color-platinum)] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-violet)] px-2.5 py-1 font-meta text-[10px] font-bold uppercase tracking-[0.16em] text-white">
            Generado por CLARA
          </span>
          <span className="font-mono text-[12px] text-[var(--color-charcoal)]">
            derecho-peticion-{contract.id}.txt
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--color-eggplant)] px-3 py-1.5 text-[12px] font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-white"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copiado" : "Copiar"}
          </button>
          <button
            onClick={onDownload}
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-[var(--color-ink)] px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[var(--color-violet)]"
          >
            <Download size={13} />
            Descargar
          </button>
        </div>
      </div>
      <pre className="max-h-[480px] overflow-y-auto whitespace-pre-wrap p-5 font-mono text-[12px] leading-[1.7] text-[var(--color-charcoal)] scrollbar-thin">
        {text}
      </pre>
    </motion.div>
  );
}
