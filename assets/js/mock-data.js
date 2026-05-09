/* ============================================================
   mock-data.js — datos + capa "API" simulada para el chat CLARA
   --------------------------------------------------------------
   Todo es ficción ambientada en Santander para que el flujo se
   sienta auténtico. Cuando Nicolás conecte el backend real,
   se reemplazan los cuerpos de las funciones searchContracts /
   getContract / audit por fetch a:
     GET  https://api-ronda2.tikno.pro/api/v1/contratos/search?q=...
     GET  https://api-ronda2.tikno.pro/api/v1/contratos/:id
     POST <orquestador>/audit
   La firma se mantiene → chat.js no se entera del cambio.
   ============================================================ */

(function () {
  'use strict';

  // ───── Catálogo de contratos ficticios (3) ─────
  const CONTRACTS = [
    {
      id: 'CO1.PCCNTR.7176920',
      numero: '2026-PS-00198',
      entidad: 'Alcaldía Municipal de San Gil',
      nit_entidad: '890.205.439-5',
      municipio: 'San Gil',
      departamento: 'Santander',
      contratista: 'Jairo Osorio Caballero',
      doc_prov: '91.255.804',
      objeto_corto: 'Apoyo a la gestión administrativa',
      objeto_full:
        'Prestar servicios profesionales de apoyo a la gestión en actividades inherentes al fortalecimiento institucional, acompañamiento técnico y demás actuaciones que se requieran por parte de la entidad contratante en el marco del cumplimiento de los objetivos misionales, conforme a los lineamientos establecidos por el supervisor designado.',
      valor: 48700000,
      modalidad: 'Contratación Directa',
      tipo: 'Prestación de servicios',
      estado: 'En ejecución',
      fecha_firma: '2026-02-01',
      fecha_inicio: '2026-02-05',
      fecha_fin: '2026-08-05',
      duracion_meses: 6,
      tags: ['apoyo gestion', 'san gil', 'fortalecimiento institucional', 'jairo osorio', 'multi entidad', 'prestacion servicios'],
      score: 91,
      recommend_for: ['apoyo a la gestion', 'fortalecimiento institucional', 'san gil', 'jairo osorio', 'prestacion de servicios'],
      recommend_reason:
        'Caso de libro: objeto 100% vago + contratista en 21 entidades simultáneas. CLARA lo usa como ejemplo emblemático de las 3 señales en un mismo contrato.',
      traduccion: [
        'La **Alcaldía de San Gil** contrató a **Jairo Osorio Caballero** por **$48.7 millones** durante 6 meses, para "apoyar la gestión".',
        'El contrato no dice qué tareas concretas hace, ni cuántas horas, ni qué entrega cuando termina. Es **el caso textbook** de la señal S-1: el objeto está hecho de fórmulas genéricas que se podrían pegar en cualquier contrato del país.',
        'Y hay más: el mismo contratista aparece en **21 entidades distintas** del SECOP en este momento, con 66 contratos activos. Esa es la señal S-2.',
      ],
      senales: [
        {
          id: 'S-1',
          name: 'Objeto 100% vago',
          original:
            'Prestar servicios profesionales de <mark>apoyo a la gestión</mark> en actividades inherentes al <mark>fortalecimiento institucional</mark>, <mark>acompañamiento técnico</mark> y <mark>demás actuaciones que se requieran</mark> por parte de la entidad contratante en el marco del <mark>cumplimiento de los objetivos misionales</mark>.',
          plain:
            'Cuento las palabras concretas en el objeto: cero. No hay un entregable, ni un horario, ni un producto. Si el contratista no hace nada en 6 meses, técnicamente está cumpliendo lo que dice el papel.',
          compare:
            '<strong>41.006 contratos</strong> en Santander son de prestación de servicios (87.01% del total). De esos, una fracción importante usa este lenguaje. Lo que hace este contrato especial es que <strong>NO hay nada más</strong>: el objeto entero es la cláusula vaga.',
        },
        {
          id: 'S-2',
          name: 'Contratista en 21 entidades',
          original:
            'Contratista: <mark>Jairo Osorio Caballero</mark> · CC <mark>91.255.804</mark>',
          plain:
            'La misma persona aparece firmando 66 contratos activos en 21 entidades distintas de Santander. Eso es un contrato cada 3-4 días desde enero. Físicamente posible, prácticamente sospechoso.',
          compare:
            'Está en el <strong>top 5</strong> de contratistas multi-entidad de Santander junto con Cooperativa Integral CTA y Servicios Integrados CTA. CLARA lo marca para revisión prioritaria — no para denuncia automática.',
        },
        {
          id: 'S-3',
          name: 'Valor sobre el promedio comparable',
          original:
            'Valor: <mark>$48.700.000</mark> por <mark>6 meses</mark> = $8.116.667/mes.',
          plain:
            'Para un objeto que no especifica nada, $8.1 millones al mes está dentro del rango de un profesional senior. Pero como no podemos saber qué hace, no podemos saber si vale eso o si vale otra cosa.',
          compare:
            'Contratos similares ("apoyo a la gestión", 6 meses, contratista persona natural) pagan en promedio $5.8M/mes en Santander. Este paga <span class="delta-up">+40% sobre el comparable directo</span>.',
        },
      ],
      followup: {
        'es ilegal':
          'No. CLARA NO acusa de ilegalidad. Lo que sí dice: con este nivel de imprecisión es **imposible auditar** si el contratista cumplió. Y eso debería ser un problema para cualquier ciudadano que paga impuestos.',
        'que hago':
          'Tres pasos: **1)** Pedís el plan de trabajo del contratista (debe existir aunque el objeto sea vago). **2)** Pedís los informes mensuales con productos entregables. **3)** Si no aparecen, radicás queja ante la Personería Municipal y la Contraloría.',
        'que puedo hacer':
          'Tres pasos: **1)** Pedís el plan de trabajo del contratista. **2)** Pedís los informes mensuales con productos entregables. **3)** Si no aparecen, radicás queja ante la Personería Municipal y la Contraloría. CLARA te genera el derecho de petición ya rellenado con los datos de este contrato.',
        'otros contratos':
          'Sí — Jairo Osorio Caballero tiene 66 contratos activos en 21 entidades de Santander. En la versión real, CLARA cruza el documento contra el SECOP II completo y te lista los 5 más recientes con entidad y valor.',
        'quien firmo':
          'El contrato lo firmaron el 1 de febrero de 2026 el alcalde de San Gil y el contratista Jairo Osorio Caballero. Los nombres exactos del documento están en el SECOP II — CLARA no los inventa.',
      },
      derecho_peticion: `# Derecho de petición de información

**Para:** Alcaldía Municipal de San Gil
**Asunto:** Solicitud de información — Contrato 2026-PS-00198

En ejercicio del derecho fundamental de petición consagrado en el artículo 23 de la Constitución Política de Colombia, solicito:

1. Plan de trabajo aportado por el contratista al iniciar el contrato.
2. Informes mensuales de actividades y productos entregables hasta la fecha.
3. Bitácora de supervisión por parte del funcionario designado.
4. Justificación del valor mensual del contrato frente a la escala salarial de la entidad.

Cordialmente,
[firma]
[fecha]`,
    },

    {
      id: 'CO1.PCCNTR.7188340',
      numero: '2025-AE-00284',
      entidad: 'Alcaldía Municipal de Bucaramanga',
      nit_entidad: '890.201.222-0',
      municipio: 'Bucaramanga',
      departamento: 'Santander',
      contratista: 'Cooperativa Integral CTA',
      doc_prov: '811.029.345-2',
      objeto_corto: 'Alimentación escolar PAE · 12.500 cupos',
      objeto_full:
        'Suministro y entrega de complementos alimentarios escolares en la modalidad jornada mañana y tarde para 12.500 estudiantes matriculados en sedes oficiales del municipio de Bucaramanga, conforme a los lineamientos del Programa de Alimentación Escolar (PAE) y demás actividades de apoyo a la gestión que requiera la Secretaría de Educación durante el calendario académico 2025.',
      valor: 4380000000,
      modalidad: 'Contratación Directa',
      tipo: 'Suministro',
      estado: 'Liquidado',
      fecha_firma: '2025-02-10',
      fecha_inicio: '2025-02-15',
      fecha_fin: '2025-12-15',
      duracion_meses: 10,
      tags: ['alimentacion', 'escolar', 'pae', 'bucaramanga', 'cooperativa', 'cta', 'estudiantes', 'comida'],
      score: 74,
      recommend_for: ['alimentacion escolar', 'pae', 'bucaramanga', 'cooperativa integral', 'comida escolar'],
      recommend_reason:
        'Es el contrato del PAE más voluminoso de Bucaramanga del último año Y lo firma una cooperativa que aparece en otras 46 entidades de Santander al mismo tiempo.',
      traduccion: [
        'La **Alcaldía de Bucaramanga** contrató a la **Cooperativa Integral CTA** para entregar el refrigerio escolar a **12.500 niños** durante el calendario 2025, por **$4.380 millones**.',
        'El objeto es claro en lo principal — pero termina con "demás actividades de apoyo a la gestión que requiera la Secretaría", una frase que en CLARA dispara la **señal S-1** porque permite cobrar tareas extra sin definirlas.',
        'Lo más llamativo es la S-2: la Cooperativa Integral CTA tiene contratos vigentes en **47 entidades distintas de Santander** al mismo tiempo. No siempre es ilegal — pero es muchísimo.',
      ],
      senales: [
        {
          id: 'S-1',
          name: 'Cláusula abierta al final',
          original:
            '... conforme a los lineamientos del Programa de Alimentación Escolar (PAE) y <mark>demás actividades de apoyo a la gestión que requiera la Secretaría de Educación</mark> durante el calendario académico 2025.',
          plain:
            'La parte buena del contrato es medible: 12.500 raciones diarias por colegio. La parte vaga es el "demás" — bajo esa cláusula la entidad podría sumar tareas sin pasar por nuevo contrato.',
          compare:
            'En el 87% de los contratos de prestación de servicios de Santander aparece alguna versión de "apoyo a la gestión" o "demás actividades". CLARA solo marca cuando es literalmente la única definición — acá es un cierre, no la parte principal.',
        },
        {
          id: 'S-2',
          name: 'Contratista en 47 entidades a la vez',
          original:
            'Contratista: <mark>Cooperativa Integral CTA</mark> — NIT <mark>811.029.345-2</mark>',
          plain:
            'Esta misma cooperativa aparece como contratista en 47 entidades públicas distintas de Santander, durante el mismo periodo. Suma 51 contratos vigentes simultáneos. Eso supera por mucho el umbral CLARA (3+ entidades) y la convierte en un caso de revisión prioritaria.',
          compare:
            'En Santander hay <strong>667 contratistas</strong> con presencia en 3+ entidades simultáneas. Cooperativa Integral CTA está en el <strong>top 3</strong> con 47 entidades. Esto NO la inhabilita — pero un ciudadano informado debería preguntar cómo opera en tantas alcaldías a la vez.',
        },
      ],
      followup: {
        'multi entidad':
          'CLARA cruza el documento del proveedor (NIT 811.029.345-2) contra todas las entidades del SECOP II del mismo año. La Cooperativa Integral CTA aparece en 47 entidades de Santander.',
        'es legal':
          'Sí, una cooperativa puede contratar con muchas entidades a la vez si cumple los requisitos. Lo que CLARA marca es que **el patrón vale la pena revisarse** — especialmente si la cooperativa fue creada hace poco o si los miembros aparecen en contratos individuales también.',
        'quien firmo':
          'Por la Alcaldía: el alcalde de Bucaramanga (período 2024-2027). Por la cooperativa: el representante legal según su acta de constitución. Los nombres exactos están en el SECOP II.',
        'que puedo hacer':
          'Pedís via derecho de petición: **(a)** acta de constitución y miembros de la cooperativa, **(b)** listado de los demás contratos vigentes, **(c)** mecanismo de supervisión de la entrega diaria de cupos. CLARA te genera el documento.',
      },
      derecho_peticion: `# Derecho de petición de información

**Para:** Alcaldía Municipal de Bucaramanga · Secretaría de Educación
**Asunto:** Solicitud de información — Contrato 2025-AE-00284 (PAE Cooperativa Integral CTA)

Yo, [tu nombre], identificado(a) con cédula [número], solicito en ejercicio del derecho fundamental de petición:

1. Acta de constitución y registro de la Cooperativa Integral CTA aportados al proceso.
2. Listado de los demás contratos vigentes de esta cooperativa en otras entidades del Estado durante 2025.
3. Mecanismo de supervisión de la entrega diaria de los 12.500 cupos PAE y reporte de cumplimiento.

Cordialmente,
[firma]
[fecha]`,
    },

    {
      id: 'CO1.PCCNTR.7194501',
      numero: '2026-PS-00712',
      entidad: 'Alcaldía Municipal de Floridablanca',
      nit_entidad: '890.205.176-3',
      municipio: 'Floridablanca',
      departamento: 'Santander',
      contratista: 'Operadora Logística del Oriente S.A.S.',
      doc_prov: '900.184.722-1',
      objeto_corto: 'Transporte escolar rural · 14 rutas',
      objeto_full:
        'Prestar el servicio de transporte escolar rural para los estudiantes matriculados en las instituciones educativas oficiales del municipio de Floridablanca, en catorce (14) rutas previamente identificadas por la Secretaría de Educación, conforme a las actividades inherentes al fortalecimiento del derecho fundamental a la educación y demás actuaciones que se requieran por parte de la entidad contratante en el marco del cumplimiento de los objetivos misionales.',
      valor: 1820000000,
      modalidad: 'Contratación Directa',
      tipo: 'Prestación de servicios',
      estado: 'En ejecución',
      fecha_firma: '2026-01-29',
      fecha_inicio: '2026-02-05',
      fecha_fin: '2026-11-30',
      duracion_meses: 10,
      tags: ['transporte', 'escolar', 'rural', 'floridablanca', 'educacion', 'rutas', 'estudiantes', 'bus'],
      score: 68,
      recommend_for: ['transporte escolar', 'floridablanca', 'rutas escolares', 'transporte rural', 'educacion santander'],
      recommend_reason:
        'Es el contrato de transporte escolar más reciente de Floridablanca y combina dos señales: objeto vago al final y un valor por ruta que está por encima del promedio de Bucaramanga.',
      traduccion: [
        'La **Alcaldía de Floridablanca** contrató a una empresa para llevar a 14 rutas de niños del campo hasta sus colegios, durante 10 meses, por **$1.820 millones**.',
        'Hasta acá suena claro. El problema es que el contrato cierra con frases tipo "demás actuaciones que se requieran" — una puerta abierta para sumar tareas no especificadas. Cuando lo comparo con los contratos similares de Bucaramanga del mismo año, el valor por ruta sale alrededor de **18% más caro** sin que el contrato explique por qué.',
        'Esto NO significa que sea ilegal. Significa que vale la pena preguntar.',
      ],
      senales: [
        {
          id: 'S-1',
          name: 'Objeto vago en el cierre',
          original:
            '... y demás <mark>actuaciones que se requieran por parte de la entidad contratante</mark> en el marco del <mark>cumplimiento de los objetivos misionales</mark>.',
          plain:
            'El contrato es claro al inicio (transporte de 14 rutas) pero termina con una cláusula abierta. Eso permite agregar tareas no especificadas sin que tengan que justificarse aparte.',
          compare:
            'En 2025 el equipo encontró este mismo patrón en el <strong>62% de los contratos de transporte escolar</strong> de Santander. No es exclusivo de Floridablanca — pero acá sí está presente.',
        },
        {
          id: 'S-3',
          name: 'Sobrecosto vs municipios vecinos',
          original:
            'Valor total del contrato: <mark>$1.820.000.000 COP</mark> por <mark>14 rutas</mark> durante <mark>10 meses</mark>.',
          plain:
            'Eso da $130 millones por ruta. En Bucaramanga, contratos comparables del mismo año pagan en promedio $110 millones por ruta. Es ~18% más.',
          compare:
            'Floridablanca paga <strong>$130M / ruta</strong>. Bucaramanga paga <strong>$110M / ruta</strong> (promedio). Diferencia: <span class="delta-up">+18%</span>. Si las rutas son comparables en distancia y estudiantes, vale la pena pedir el detalle del costeo.',
        },
      ],
      followup: {
        'que puedo hacer':
          'Podés radicar un **derecho de petición** ante la Alcaldía pidiendo el costeo desagregado por ruta (kilometraje, estudiantes por ruta, valor por kilómetro). Tenés 15 días hábiles de respuesta por ley. CLARA te genera el borrador con todos los datos del contrato ya rellenados.',
        'que hago':
          'Radicás un derecho de petición pidiendo el costeo por ruta y la justificación del valor unitario. CLARA te lo arma con los datos de este contrato.',
        'es ilegal':
          'No, ningún hallazgo de CLARA es una acusación de ilegalidad. La señal S-1 marca lenguaje impreciso, no fraude. La S-3 marca un valor por encima del vecino, pero podría haber razones legítimas (distancias mayores, vehículos más nuevos, etc). El siguiente paso es **pedir explicación oficial**, no denunciar.',
        'quien firmo':
          'El contrato fue firmado el 29 de enero de 2026 por el alcalde y el representante legal de Operadora Logística del Oriente S.A.S. (NIT 900.184.722-1). El nombre exacto está en el documento original.',
      },
      derecho_peticion: `# Derecho de petición de información

**Para:** Alcaldía Municipal de Floridablanca
**Asunto:** Solicitud de información — Contrato 2026-PS-00712 (transporte escolar rural)

Yo, [tu nombre], identificado(a) con cédula [número], en ejercicio del derecho fundamental de petición consagrado en el artículo 23 de la Constitución Política de Colombia, solicito respetuosamente:

1. Costeo desagregado por cada una de las 14 rutas del Contrato 2026-PS-00712.
2. Kilometraje y número de estudiantes asignados a cada ruta.
3. Justificación del valor unitario por ruta-mes y comparativo con la última contratación equivalente de la entidad.

Agradezco respuesta en los términos del Decreto 491 de 2020.

Cordialmente,
[firma]
[fecha]`,
    },
  ];

  // ───── Helpers internos ─────
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const randomDelay = (min, max) => wait(min + Math.random() * (max - min));

  function formatCOP(value) {
    if (value >= 1_000_000_000) {
      return `$${(value / 1_000_000_000).toLocaleString('es-CO', { maximumFractionDigits: 2 })} mil millones`;
    }
    if (value >= 1_000_000) {
      return `$${(value / 1_000_000).toLocaleString('es-CO', { maximumFractionDigits: 1 })} millones`;
    }
    return `$${value.toLocaleString('es-CO')}`;
  }

  function findRelated(query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return [];

    const tokens = q.split(/[\s,.\-/_]+/).filter((t) => t.length >= 3);

    const scored = CONTRACTS.map((c) => {
      let score = 0;
      const haystack = [
        c.entidad, c.contratista, c.objeto_corto, c.municipio, c.objeto_full,
        ...(c.tags || []), ...(c.recommend_for || []),
      ].join(' ').toLowerCase();

      if (haystack.includes(q)) score += 12;

      (c.recommend_for || []).forEach((kw) => {
        if (q.includes(kw.toLowerCase())) score += 8;
        else if (tokens.some((t) => kw.toLowerCase().includes(t))) score += 4;
      });

      (c.tags || []).forEach((tag) => {
        if (tokens.some((t) => tag.includes(t))) score += 2;
      });

      tokens.forEach((t) => {
        if (c.municipio.toLowerCase().includes(t)) score += 3;
        if (c.entidad.toLowerCase().includes(t)) score += 2;
        if (c.contratista.toLowerCase().includes(t)) score += 3;
        if (c.objeto_corto.toLowerCase().includes(t)) score += 2;
      });

      return { c, score };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    // Sin matches → devolvemos los 3 contratos ordenados por score CLARA
    if (scored.length === 0) {
      return CONTRACTS.slice()
        .sort((a, b) => b.score - a.score)
        .map((c, i) => ({ ...c, recommended: i === 0 }));
    }

    return scored.map((x, i) => ({ ...x.c, recommended: i === 0 }));
  }

  function matchFollowup(contract, question) {
    const q = (question || '').toLowerCase();
    const entries = Object.entries(contract.followup || {});
    for (const [keyword, answer] of entries) {
      const kwTokens = keyword.toLowerCase().split(/\s+/);
      if (kwTokens.every((t) => q.includes(t))) {
        return answer;
      }
    }
    return [
      `Sobre el contrato **${contract.numero}** (${contract.entidad}), no tengo respuesta scriptada a esa pregunta exacta en esta versión simulada.`,
      `En el producto real, acá llamaría al orquestador con: \`POST /audit { contract_id: "${contract.id}", question: "${question}" }\` y te traduciría la respuesta del LLM en lenguaje plano.`,
      `Mientras tanto, podés probar preguntas como: *"¿qué puedo hacer?"*, *"¿es ilegal?"*, *"¿quién firmó?"*.`,
    ].join('\n\n');
  }

  // ───── API simulada ─────
  async function searchContracts(query) {
    await randomDelay(900, 1500);
    return findRelated(query);
  }

  async function getContract(id) {
    await randomDelay(400, 700);
    const c = CONTRACTS.find((x) => x.id === id);
    if (!c) throw new Error(`Contrato no encontrado: ${id}`);
    return c;
  }

  async function audit({ contract_id, mode = 'translate', question = '' }) {
    const contract = CONTRACTS.find((x) => x.id === contract_id);
    if (!contract) throw new Error(`Contrato no encontrado: ${contract_id}`);

    if (mode === 'translate') {
      await randomDelay(1100, 1700);
      return { contract_id, mode, paragraphs: contract.traduccion };
    }

    if (mode === 'full') {
      await randomDelay(2400, 3400);
      return {
        contract_id, mode,
        score: contract.score,
        senales: contract.senales,
        derecho_peticion_md: contract.derecho_peticion,
      };
    }

    if (mode === 'followup') {
      await randomDelay(1100, 1800);
      return { contract_id, mode, answer: matchFollowup(contract, question) };
    }

    throw new Error(`Modo desconocido: ${mode}`);
  }

  // ───── Expose ─────
  window.CLARA_API = {
    contracts: CONTRACTS,
    formatCOP,
    searchContracts,
    getContract,
    audit,
  };
})();
