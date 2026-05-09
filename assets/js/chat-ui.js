/* ============================================================
   chat-ui.js — helpers de renderizado del chat
   --------------------------------------------------------------
   No tiene estado propio. Solo dibuja en el DOM.
   chat.js es el orquestador y le pide a este módulo que pinte.
   ============================================================ */

(function () {
  'use strict';

  const dom = {
    welcome:        document.getElementById('chatWelcome'),
    stream:         document.getElementById('chatStream'),
    panelEmpty:     document.getElementById('panelEmpty'),
    panelContract:  document.getElementById('panelContract'),
    panelPane:      document.getElementById('panelPane'),
    shell:          document.getElementById('chatShell'),
  };

  // Stream se inicializa con un wrapper interno
  if (dom.stream && !dom.stream.querySelector('.chat-stream-inner')) {
    const inner = document.createElement('div');
    inner.className = 'chat-stream-inner';
    dom.stream.appendChild(inner);
  }

  function streamInner() {
    return dom.stream.querySelector('.chat-stream-inner');
  }

  function refreshIcons() {
    if (window.lucide) lucide.createIcons();
  }

  function scrollChatToBottom() {
    if (!dom.stream) return;
    requestAnimationFrame(() => {
      dom.stream.scrollTop = dom.stream.scrollHeight;
    });
  }

  // ───── Welcome ─────
  function hideWelcome() {
    if (dom.welcome) dom.welcome.classList.add('hidden');
  }
  function showWelcome() {
    if (dom.welcome) dom.welcome.classList.remove('hidden');
  }

  // ───── Mensajes (burbujas) ─────
  function makeMessage(role) {
    const wrap = document.createElement('div');
    wrap.className = `msg ${role}`;
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = role === 'user' ? 'Tú' : 'C';
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    wrap.appendChild(avatar);
    wrap.appendChild(bubble);
    return { wrap, bubble };
  }

  function appendUserMessage(text) {
    const { wrap, bubble } = makeMessage('user');
    bubble.textContent = text;
    streamInner().appendChild(wrap);
    scrollChatToBottom();
    return wrap;
  }

  function appendClaraMessage(html) {
    const { wrap, bubble } = makeMessage('clara');
    bubble.innerHTML = html;
    streamInner().appendChild(wrap);
    scrollChatToBottom();
    return { wrap, bubble };
  }

  // ───── Thinking dots ─────
  function appendThinking() {
    const wrap = document.createElement('div');
    wrap.className = 'msg clara thinking';
    wrap.dataset.thinking = '1';
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = 'C';
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = `
      <span class="thinking-dot"></span>
      <span class="thinking-dot"></span>
      <span class="thinking-dot"></span>
    `;
    wrap.appendChild(avatar);
    wrap.appendChild(bubble);
    streamInner().appendChild(wrap);
    scrollChatToBottom();
    return wrap;
  }

  function removeThinking() {
    const t = streamInner().querySelector('[data-thinking]');
    if (t) t.remove();
  }

  // ───── Render de párrafos con fade-in (sin streaming letra a letra) ─────
  // Cada párrafo aparece completo, con un pequeño delay entre uno y otro
  // para que el ritmo de lectura se sienta humano sin tipeo.
  function renderParagraphs(bubble, paragraphs, gap = 380) {
    bubble.innerHTML = '';
    return new Promise((resolve) => {
      let i = 0;
      const next = () => {
        if (i >= paragraphs.length) {
          scrollChatToBottom();
          resolve();
          return;
        }
        const p = document.createElement('p');
        p.className = 'msg-para';
        p.innerHTML = mdInline(paragraphs[i]);
        bubble.appendChild(p);
        scrollChatToBottom();
        i++;
        setTimeout(next, gap);
      };
      next();
    });
  }

  // Markdown inline mínimo: **bold** + *italics*
  function mdInline(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|\W)\*([^*]+?)\*(\W|$)/g, '$1<em>$2</em>$3');
  }

  // ───── Lista de contratos (cards) ─────
  function appendContractList(contracts, onSelect) {
    const { wrap, bubble } = makeMessage('clara');
    const intro = document.createElement('p');
    intro.innerHTML = `Encontré <strong>${contracts.length} contrato${contracts.length === 1 ? '' : 's'}</strong> que puede${contracts.length === 1 ? '' : 'n'} venirte bien. La de arriba es la más relacionada con tu pregunta.`;
    bubble.appendChild(intro);

    const list = document.createElement('div');
    list.className = 'contract-list';

    contracts.forEach((c) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'contract-card' + (c.recommended ? ' recommended' : '');
      card.dataset.contractId = c.id;

      if (c.recommended) {
        const badge = document.createElement('span');
        badge.className = 'contract-recommend-badge';
        badge.innerHTML = `<i data-lucide="sparkles" style="width:10px;height:10px"></i> Más relevante para ti`;
        card.appendChild(badge);
      }

      const meta = document.createElement('div');
      meta.className = 'contract-meta';
      meta.innerHTML = `
        <span>${c.numero}</span>
        <span class="pipe">·</span>
        <span>${c.modalidad}</span>
        <span class="pipe">·</span>
        <span>${c.duracion_meses} meses</span>
      `;
      card.appendChild(meta);

      const name = document.createElement('p');
      name.className = 'contract-name';
      name.textContent = c.entidad;
      card.appendChild(name);

      const objeto = document.createElement('p');
      objeto.className = 'contract-objeto';
      objeto.textContent = c.objeto_corto;
      card.appendChild(objeto);

      const footer = document.createElement('div');
      footer.className = 'contract-footer';
      const value = document.createElement('span');
      value.className = 'contract-value';
      value.textContent = window.CLARA_API.formatCOP(c.valor);
      footer.appendChild(value);

      const cta = document.createElement('span');
      cta.className = 'contract-cta';
      cta.innerHTML = 'Ver contrato <i data-lucide="arrow-right" style="width:12px;height:12px"></i>';
      footer.appendChild(cta);
      card.appendChild(footer);

      if (c.recommended && c.recommend_reason) {
        const reason = document.createElement('p');
        reason.className = 'recommend-reason';
        reason.textContent = c.recommend_reason;
        card.appendChild(reason);
      }

      card.addEventListener('click', () => onSelect(c.id, card));
      list.appendChild(card);
    });

    bubble.appendChild(list);
    streamInner().appendChild(wrap);
    refreshIcons();
    scrollChatToBottom();
    return list;
  }

  function highlightSelectedCard(contractId) {
    streamInner().querySelectorAll('.contract-card').forEach((card) => {
      card.classList.toggle('selected', card.dataset.contractId === contractId);
    });
  }

  // ───── Botones de decisión (analizar / ver otro) ─────
  function appendDecisionRow({ onAnalyze, onAnother }) {
    const { wrap, bubble } = makeMessage('clara');
    const p = document.createElement('p');
    p.innerHTML = `Listo, ¿querés que <strong>analice este contrato a fondo</strong> (señales, comparaciones con vecinos, hallazgos) o preferís <strong>ver otro contrato</strong>?`;
    bubble.appendChild(p);

    const row = document.createElement('div');
    row.className = 'decision-row';

    const analyzeBtn = document.createElement('button');
    analyzeBtn.type = 'button';
    analyzeBtn.className = 'decision-btn primary';
    analyzeBtn.innerHTML = `<i data-lucide="search" style="width:14px;height:14px"></i> Sí, analizar a fondo`;
    analyzeBtn.addEventListener('click', () => {
      analyzeBtn.disabled = true;
      anotherBtn.disabled = true;
      onAnalyze();
    });

    const anotherBtn = document.createElement('button');
    anotherBtn.type = 'button';
    anotherBtn.className = 'decision-btn ghost';
    anotherBtn.innerHTML = `<i data-lucide="list" style="width:14px;height:14px"></i> Ver otro contrato`;
    anotherBtn.addEventListener('click', () => {
      analyzeBtn.disabled = true;
      anotherBtn.disabled = true;
      onAnother();
    });

    row.appendChild(analyzeBtn);
    row.appendChild(anotherBtn);
    bubble.appendChild(row);

    streamInner().appendChild(wrap);
    refreshIcons();
    scrollChatToBottom();
    return wrap;
  }

  // ───── Loader del análisis (con scanner + sonido) ─────
  const ANALYZING_LINES = [
    'Leyendo cláusulas del contrato…',
    'Cruzando con la base de datos del SECOP II…',
    'Comparando con municipios vecinos…',
    'Buscando contratistas multi-entidad…',
    'Calculando score de riesgo…',
    'Pesando las 3 señales…',
    'Armando hallazgos en lenguaje plano…',
  ];

  function appendAnalyzing() {
    const { wrap, bubble } = makeMessage('clara');
    bubble.innerHTML = '';
    bubble.style.maxWidth = 'calc(100% - 56px)';
    bubble.style.padding = '0';
    bubble.style.background = 'transparent';

    const card = document.createElement('div');
    card.className = 'analyzing-card';
    card.dataset.role = 'analyzing';
    card.innerHTML = `
      <div class="analyzing-content">
        <div class="analyzing-eyebrow">// análisis en curso</div>
        <p class="analyzing-text" data-rotator>${ANALYZING_LINES[0]}</p>
        <div class="analyzing-bars" aria-hidden="true">
          <span class="analyzing-bar"></span><span class="analyzing-bar"></span>
          <span class="analyzing-bar"></span><span class="analyzing-bar"></span>
          <span class="analyzing-bar"></span><span class="analyzing-bar"></span>
          <span class="analyzing-bar"></span>
        </div>
      </div>
    `;
    bubble.appendChild(card);
    streamInner().appendChild(wrap);
    scrollChatToBottom();

    // Rotador de texto cada 1.6s
    const rotator = card.querySelector('[data-rotator]');
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % ANALYZING_LINES.length;
      rotator.style.opacity = '0';
      setTimeout(() => {
        rotator.textContent = ANALYZING_LINES[idx];
        rotator.style.opacity = '1';
      }, 220);
    }, 1600);
    rotator.style.transition = 'opacity 220ms ease';
    card._interval = interval;

    return wrap;
  }

  function removeAnalyzing(node) {
    if (!node) return;
    const card = node.querySelector('.analyzing-card');
    if (card && card._interval) clearInterval(card._interval);
    node.remove();
  }

  // ───── Hallazgos ─────
  function appendFindings({ contract, score, senales, derecho_peticion_md, onFollowupHint, onDownloadDP }) {
    const { wrap, bubble } = makeMessage('clara');
    bubble.style.maxWidth = 'calc(100% - 56px)';
    bubble.style.padding = '0';
    bubble.style.background = 'transparent';

    const card = document.createElement('div');
    card.className = 'findings-card';

    // Header con score
    const header = document.createElement('div');
    header.className = 'findings-header';

    const headerLeft = document.createElement('div');
    headerLeft.innerHTML = `
      <div class="findings-eyebrow">Análisis CLARA · ${contract.numero}</div>
      <h3 class="findings-title">${senales.length === 1 && senales[0].id === 'OK' ? 'Sin señales activas' : `${senales.length} señal${senales.length === 1 ? '' : 'es'} detectada${senales.length === 1 ? '' : 's'}`}</h3>
    `;
    header.appendChild(headerLeft);

    const scoreLevel = score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low';
    const scoreEl = document.createElement('div');
    scoreEl.className = `score ${scoreLevel}`;
    scoreEl.innerHTML = `
      <div class="score-value">${score}</div>
      <div class="score-label">Score / 100</div>
    `;
    header.appendChild(scoreEl);

    card.appendChild(header);

    // Bloques de señales
    senales.forEach((s, i) => {
      const block = document.createElement('div');
      block.className = 'signal-block';
      if (i === 0) block.classList.add('open');

      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'signal-block-header';
      head.innerHTML = `
        <span class="signal-block-id">SEÑAL · ${s.id}</span>
        <span class="signal-block-name">${s.name}</span>
        <i data-lucide="chevron-down" class="signal-block-chev" style="width:16px;height:16px"></i>
      `;
      head.addEventListener('click', () => block.classList.toggle('open'));
      block.appendChild(head);

      const body = document.createElement('div');
      body.className = 'signal-block-body';
      body.innerHTML = `
        <div class="clip-pair">
          <div class="clip original">
            <span class="clip-label">📄 Texto original del contrato</span>
            ${s.original}
          </div>
          <div class="clip plain">
            <span class="clip-label">💬 Lo que esto significa</span>
            ${s.plain}
          </div>
        </div>
        <div class="compare-row">
          <strong>📊 Comparación:</strong> ${s.compare}
        </div>
      `;
      block.appendChild(body);
      card.appendChild(block);
    });

    // Acciones finales
    const actions = document.createElement('div');
    actions.className = 'findings-actions';

    const downloadBtn = document.createElement('button');
    downloadBtn.type = 'button';
    downloadBtn.className = 'decision-btn primary';
    downloadBtn.innerHTML = `<i data-lucide="file-down" style="width:14px;height:14px"></i> Generar derecho de petición`;
    downloadBtn.addEventListener('click', () => onDownloadDP(derecho_peticion_md));
    actions.appendChild(downloadBtn);

    const askBtn = document.createElement('button');
    askBtn.type = 'button';
    askBtn.className = 'decision-btn ghost';
    askBtn.innerHTML = `<i data-lucide="message-square" style="width:14px;height:14px"></i> Quiero preguntar algo más`;
    askBtn.addEventListener('click', onFollowupHint);
    actions.appendChild(askBtn);

    card.appendChild(actions);
    bubble.appendChild(card);
    streamInner().appendChild(wrap);
    refreshIcons();
    scrollChatToBottom();
    return wrap;
  }

  // ───── Panel derecho · contrato raw ─────
  function showContractInPanel(contract, onBack) {
    if (!dom.panelContract || !dom.panelEmpty) return;
    dom.panelEmpty.hidden = true;
    dom.panelContract.hidden = false;

    dom.panelContract.innerHTML = '';

    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'panel-back';
    back.innerHTML = `<i data-lucide="arrow-left" style="width:14px;height:14px"></i> Cambiar de contrato`;
    back.addEventListener('click', onBack);
    dom.panelContract.appendChild(back);

    const eyebrow = document.createElement('div');
    eyebrow.className = 'panel-eyebrow';
    eyebrow.textContent = `Contrato ${contract.numero}`;
    dom.panelContract.appendChild(eyebrow);

    const title = document.createElement('h2');
    title.textContent = contract.entidad;
    dom.panelContract.appendChild(title);

    const tag = document.createElement('span');
    tag.className = 'panel-tag';
    tag.innerHTML = `<i data-lucide="file-text" style="width:11px;height:11px"></i> Datos del SECOP II tal cual`;
    dom.panelContract.appendChild(tag);

    // Tabla raw con todos los campos
    const dl = document.createElement('dl');
    dl.className = 'raw-grid';
    dl.innerHTML = `
      <dt>NIT entidad</dt><dd class="mono">${contract.nit_entidad}</dd>
      <dt>Municipio</dt><dd>${contract.municipio} · ${contract.departamento}</dd>
      <dt>Contratista</dt><dd>${contract.contratista}</dd>
      <dt>Doc. proveedor</dt><dd class="mono">${contract.doc_prov}</dd>
      <dt>Modalidad</dt><dd>${contract.modalidad}</dd>
      <dt>Tipo</dt><dd>${contract.tipo}</dd>
      <dt>Estado</dt><dd>${contract.estado}</dd>
      <dt>Valor</dt><dd class="value">${window.CLARA_API.formatCOP(contract.valor)} <span style="opacity:0.6;font-family:var(--font-mono);font-size:11px">(${contract.valor.toLocaleString('es-CO')} COP)</span></dd>
      <dt>Firma</dt><dd class="mono">${contract.fecha_firma}</dd>
      <dt>Inicio</dt><dd class="mono">${contract.fecha_inicio}</dd>
      <dt>Fin</dt><dd class="mono">${contract.fecha_fin}</dd>
      <dt>Duración</dt><dd>${contract.duracion_meses} meses</dd>
    `;
    dom.panelContract.appendChild(dl);

    const objetoLabel = document.createElement('div');
    objetoLabel.className = 'panel-eyebrow';
    objetoLabel.textContent = 'Objeto del contrato (literal)';
    dom.panelContract.appendChild(objetoLabel);

    const objeto = document.createElement('div');
    objeto.className = 'raw-objeto';
    objeto.textContent = contract.objeto_full;
    dom.panelContract.appendChild(objeto);

    const source = document.createElement('div');
    source.className = 'raw-source';
    source.textContent = `Fuente · SECOP II · ID ${contract.id}`;
    dom.panelContract.appendChild(source);

    refreshIcons();
    if (dom.panelPane) dom.panelPane.scrollTop = 0;
    if (dom.shell) dom.shell.classList.add('panel-open');
  }

  function clearPanel() {
    if (!dom.panelContract || !dom.panelEmpty) return;
    dom.panelContract.hidden = true;
    dom.panelContract.innerHTML = '';
    dom.panelEmpty.hidden = false;
    if (dom.shell) dom.shell.classList.remove('panel-open');
  }

  // ───── Descargar derecho de petición como .md ─────
  function downloadMarkdown(filename, content) {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ───── Reset completo del stream ─────
  function resetStream() {
    if (!dom.stream) return;
    streamInner().innerHTML = '';
    showWelcome();
    clearPanel();
  }

  // Expose
  window.CLARA_UI = {
    hideWelcome,
    showWelcome,
    appendUserMessage,
    appendClaraMessage,
    appendThinking,
    removeThinking,
    renderParagraphs,
    appendContractList,
    highlightSelectedCard,
    appendDecisionRow,
    appendAnalyzing,
    removeAnalyzing,
    appendFindings,
    showContractInPanel,
    clearPanel,
    downloadMarkdown,
    resetStream,
    scrollChatToBottom,
    refreshIcons,
  };
})();
