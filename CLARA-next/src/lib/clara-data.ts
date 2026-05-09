/**
 * CLARA · Single source of truth for all data shown on the landing.
 * All numbers come from CONTEXT_real.md (snapshot SECOP II 2026-05-06, Santander).
 */

export const SANTANDER_KPIS = {
  contratos: 47128,
  valorBillonesCop: 4.41,
  entidades: 197,
  contratistasUnicos: 27412,
  prestacionServiciosPct: 87.01,
  prestacionServiciosCount: 41006,
  contratacionDirectaPct: 79.08,
  contratacionDirectaCount: 37268,
  contratistasMultiEntidad: 667,
} as const;

export type Signal = {
  id: "S-1" | "S-2" | "S-3";
  name: string;
  short: string;
  description: string;
  detection: string;
  citizenOutput: string;
  example: { label: string; text: string };
  icon: "file-question" | "users" | "trending-up";
};

export const SIGNALS: Signal[] = [
  {
    id: "S-1",
    name: "Objeto vago",
    short: "El contrato no dice qué se entrega",
    description: 'El contrato dice "apoyo a la gestión", "fortalecimiento institucional" o frases similares — sin entregables medibles.',
    detection: "Match SQL sobre objeto_del_contrato con patrones %apoyo%gesti%n%, %fortalecimiento%institucional%, %servicios%profesionales%apoyo%.",
    citizenOutput:
      'Este contrato dice que sirve para "apoyo a la gestión". En lenguaje normal eso significa que NO se sabe qué se contrató ni cómo verificar si se cumplió.',
    example: {
      label: "Detectado en Santander",
      text: "El 87.01% de los contratos son de prestación de servicios. CLARA escanea su objeto y marca los que no especifican qué se entrega.",
    },
    icon: "file-question",
  },
  {
    id: "S-2",
    name: "Contratista en múltiples entidades",
    short: "La misma empresa o persona aparece en 3+ entidades a la vez",
    description: "La misma empresa o persona aparece simultáneamente en 3 o más entidades públicas. No siempre es ilegal — siempre vale la pena preguntar.",
    detection: "GROUP BY documento_proveedor HAVING COUNT(DISTINCT nit_entidad) ≥ 3 sobre el snapshot vivo.",
    citizenOutput:
      "Este contratista tiene contratos en N entidades distintas a la vez. Cuando los mismos ganan en todas partes, no es coincidencia — vale la pena preguntar por qué.",
    example: {
      label: "Caso real · Santander",
      text: "Cooperativa Integral CTA — 51 contratos en 47 entidades. Servicios Integrados CTA — 59 / 18. Jairo Osorio Caballero — 66 / 21.",
    },
    icon: "users",
  },
  {
    id: "S-3",
    name: "Sobrecostos vs vecinos",
    short: "Tu municipio paga más que un vecino similar",
    description: "Tu municipio paga más que un municipio similar del mismo departamento por el mismo tipo de contrato. CLARA muestra la diferencia en pesos y porcentaje.",
    detection: "Compara AVG(valor_del_contrato) agrupando por nombre_entidad y filtrando por tipo_de_contrato + departamento. Marca outliers contra el percentil 75 de los vecinos.",
    citizenOutput:
      'Tu alcaldía paga $X promedio. El vecino paga $Y. Diferencia +Z%. Si los dos contratan lo mismo, deberías saber por qué.',
    example: {
      label: "Cómo lo verías",
      text: "CLARA genera el comparativo en pesos absolutos + un derecho de petición pre-llenado con los datos del contrato sospechoso.",
    },
    icon: "trending-up",
  },
];

export type Persona = {
  initial: string;
  name: string;
  role: string;
  quote: string;
  need: string;
  variant: "violet" | "rose" | "ink";
};

export const PERSONAS: Persona[] = [
  {
    initial: "M",
    name: "María",
    role: "Vendedora · Plaza de Bucaramanga",
    quote: "Pago el predial cada año. ¿Por qué mi calle sigue sin pavimentar?",
    need: "CLARA le muestra qué contrató su alcaldía con esa plata, en lenguaje que entiende, sin tener que leer 84 campos del SECOP.",
    variant: "violet",
  },
  {
    initial: "C",
    name: "Carlos",
    role: "Líder comunal · Floridablanca",
    quote: "Quiero fiscalizar pero el SECOP es jerga jurídica que no entiendo.",
    need: "CLARA le entrega el contrato traducido + la comparación con municipios vecinos + el derecho de petición listo para firmar.",
    variant: "rose",
  },
  {
    initial: "E",
    name: "Estudiante",
    role: "Universidad pública · Santander",
    quote: "Quiero denunciar algo que vi, pero no sé leer un contrato público.",
    need: "CLARA le ahorra el trabajo de aprender derecho administrativo: le dice qué pasa, qué significa, y qué puede hacer al respecto.",
    variant: "ink",
  },
];

export type Step = {
  num: 1 | 2 | 3 | 4;
  tag: string;
  name: string;
  description: string;
  icon: "message-circle-question" | "languages" | "bar-chart-3" | "megaphone";
};

export const FLOW_STEPS: Step[] = [
  {
    num: 1,
    tag: "// preguntar",
    name: "Preguntar",
    description: 'Escribís un NIT, el nombre de tu alcaldía, o "mi municipio". CLARA arranca desde lo que vos sepas — no necesita jerga.',
    icon: "message-circle-question",
  },
  {
    num: 2,
    tag: "// entender",
    name: "Entender",
    description: "El sub-agente Traductor reescribe el contrato en español plano. Subraya las partes sospechosas con una de las 3 señales.",
    icon: "languages",
  },
  {
    num: 3,
    tag: "// comparar",
    name: "Comparar",
    description: "El sub-agente Analizador lo cruza con datos vivos del SECOP: ¿este valor es normal? ¿este contratista aparece en otras entidades?",
    icon: "bar-chart-3",
  },
  {
    num: 4,
    tag: "// actuar",
    name: "Actuar",
    description: "El sub-agente Recomendador genera un derecho de petición personalizado y la ruta concreta de veeduría ciudadana.",
    icon: "megaphone",
  },
];

export type TeamMember = {
  name: string;
  github: string;
  track: "Backend" | "Frontend";
  role: string;
  description: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Nathalia Quintero",
    github: "NathQuintero",
    track: "Frontend",
    role: "Design tokens & A11y",
    description: "Diseñadora del sistema visual de CLARA, accesibilidad y polish.",
  },
  {
    name: "Nicolás Moreno",
    github: "nicolas2601",
    track: "Backend",
    role: "Capitán & Orquestador",
    description: "Capitán del equipo. Schemas Zod, orquestador MiniMax M2.7 y endpoint POST /audit.",
  },
  {
    name: "Paula Saavedra",
    github: "Paulasaah",
    track: "Frontend",
    role: "Integración API & E2E",
    description: "Integración con la API SECOP, página /clara/[nit], smoke tests E2E.",
  },
  {
    name: "Andre Julián",
    github: "Andrejulian21",
    track: "Backend",
    role: "Tools & sub-agentes",
    description: "Wrappers SECOP API y los 3 sub-agentes especialistas (Analizador, Traductor, Recomendador).",
  },
];

/**
 * Demo data — 3 contratos reales del CONTEXT.md, hardcoded.
 * Usados en /demo para la simulación interactiva del agente.
 */
export type MockContract = {
  id: string;
  nit: string;
  entidad: string;
  modalidad: string;
  tipo: string;
  valorCop: number;
  duracionMeses: number;
  contratista: string;
  documentoProveedor: string;
  objetoOriginal: string;
  objetoTraducido: string;
  signals: Array<"S-1" | "S-2" | "S-3">;
  multiEntidad?: { contratos: number; entidades: number };
  comparativo?: { tuMunicipio: number; vecino: number; diferenciaPct: number };
};

export const MOCK_CONTRACTS: MockContract[] = [
  {
    id: "2026-PS-00712",
    nit: "890.000.001-2",
    entidad: "Alcaldía Municipal de Bucaramanga",
    modalidad: "Contratación Directa",
    tipo: "Prestación de Servicios",
    valorCop: 48_700_000,
    duracionMeses: 6,
    contratista: "Cooperativa Integral CTA",
    documentoProveedor: "900.123.456-7",
    objetoOriginal:
      "Prestar servicios profesionales de apoyo a la gestión en actividades inherentes al fortalecimiento institucional, acompañamiento técnico y demás actuaciones que se requieran por parte de la entidad contratante en el marco del cumplimiento de los objetivos misionales, conforme a los lineamientos establecidos por el supervisor designado.",
    objetoTraducido:
      'La alcaldía contrató a una cooperativa por $48.7 millones para "ayudar con tareas de la entidad" — pero el contrato no dice qué tareas, ni cómo se mide si las cumplió.',
    signals: ["S-1", "S-2"],
    multiEntidad: { contratos: 51, entidades: 47 },
  },
  {
    id: "2026-CD-00184",
    nit: "892.000.039-8",
    entidad: "ESE Hospital Local de Floridablanca",
    modalidad: "Contratación Directa",
    tipo: "Prestación de Servicios",
    valorCop: 124_500_000,
    duracionMeses: 12,
    contratista: "Servicios Integrados CTA",
    documentoProveedor: "900.789.123-4",
    objetoOriginal:
      "Prestación de servicios de apoyo a la gestión administrativa, técnica y operativa para el fortalecimiento de los procesos misionales de la entidad, en cumplimiento del plan de desarrollo institucional vigente.",
    objetoTraducido:
      "El hospital pagó $124.5 millones a una cooperativa para apoyo administrativo — sin entregables específicos. La misma cooperativa tiene contratos activos en otras 17 entidades del departamento.",
    signals: ["S-1", "S-2", "S-3"],
    multiEntidad: { contratos: 59, entidades: 18 },
    comparativo: { tuMunicipio: 124_500_000, vecino: 67_000_000, diferenciaPct: 85.8 },
  },
  {
    id: "2026-PS-01337",
    nit: "890.205.176-3",
    entidad: "Gobernación de Santander",
    modalidad: "Contratación Directa",
    tipo: "Prestación de Servicios",
    valorCop: 89_400_000,
    duracionMeses: 10,
    contratista: "Jairo Osorio Caballero",
    documentoProveedor: "13.456.789",
    objetoOriginal:
      "Contratar la prestación de servicios profesionales para acompañamiento y asesoría en temas inherentes a la gestión institucional de la dependencia, así como en las demás actividades conexas que sean asignadas por el supervisor.",
    objetoTraducido:
      "La gobernación contrató a una persona natural por $89.4 millones para asesoría general — sin objeto medible. La misma persona tiene 65 contratos más activos, en otras 20 entidades del departamento.",
    signals: ["S-1", "S-2"],
    multiEntidad: { contratos: 66, entidades: 21 },
  },
];

/** Endpoints SECOP que el orquestador puede invocar como tools. */
export const SECOP_ENDPOINTS = [
  { path: "/api/v1/stats/total", purpose: "Counts globales" },
  { path: "/api/v1/stats/anios", purpose: "Distribución temporal" },
  { path: "/api/v1/pyme/proporcion", purpose: "% Pymes" },
  { path: "/api/v1/departamentos/top", purpose: "Ranking por departamento" },
  { path: "/api/v1/departamentos/{nombre}", purpose: "Detalle dept" },
  { path: "/api/v1/modalidades/top", purpose: "Ranking modalidad" },
  { path: "/api/v1/modalidades/{m}/contratos", purpose: "Contratos por modalidad" },
  { path: "/api/v1/entidades/top", purpose: "Ranking entidad" },
  { path: "/api/v1/entidades/{nit}", purpose: "Detalle entidad" },
  { path: "/api/v1/tipos/top", purpose: "Ranking tipo contrato" },
  { path: "/api/v1/anomalias/financieras", purpose: "Listado anomalías" },
  { path: "/api/v1/anomalias/financieras/validar/{id}", purpose: "Validación puntual" },
  { path: "/api/v1/pareto/entidades", purpose: "Pareto 7/80" },
  { path: "/api/v1/genero/brecha", purpose: "Brecha de género" },
  { path: "/api/v1/ambiental/total", purpose: "Cláusula ambiental" },
  { path: "/api/v1/ambiental/anticipos", purpose: "Anticipos sospechosos" },
  { path: "/health", purpose: "Liveness + DB ping" },
  { path: "/api/v1/stats/columnas", purpose: "Schema 84 cols + nulidad" },
] as const;

export const SUB_AGENTS = [
  {
    name: "Traductor",
    purpose: "Reescribe el contrato en español plano sin perder lo importante",
    inputs: "Texto crudo del contrato",
    outputs: "Versión legible · partes subrayadas",
    color: "violet",
  },
  {
    name: "Analizador",
    purpose: "Detecta las 3 señales sobre datos vivos del SECOP II",
    inputs: "NIT entidad + valor + tipo",
    outputs: "Señales disparadas + evidencia",
    color: "rose",
  },
  {
    name: "Recomendador",
    purpose: "Genera derecho de petición personalizado + ruta de acción",
    inputs: "Señales + datos del contrato",
    outputs: "Plantilla legal lista para firmar",
    color: "lavender",
  },
] as const;
