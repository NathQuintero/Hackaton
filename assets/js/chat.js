/* ============================================================
   chat.js — orquestador del flujo conversacional
   --------------------------------------------------------------
   Estados:
     IDLE                → esperando primer input
     SEARCHING           → consulta en curso
     AWAITING_SELECTION  → cards mostradas, esperando click
     TRANSLATING         → contrato seleccionado, traduciendo
     AWAITING_DECISION   → "¿analizar o ver otro?"
     ANALYZING           → corriendo el audit
     ANALYZED            → hallazgos visibles
     FOLLOWUP            → Q&A libre sobre el contrato

   Las transiciones limpian/configuran el input según el estado.
   ============================================================ */

(function () {
  'use strict';

  const ui  = window.CLARA_UI;
  const api = window.CLARA_API;

  if (!ui || !api) {
    console.error('CLARA: módulos no cargados — revisar el orden de los <script> en chat.html');
    return;
  }

  // ───── DOM refs ─────
  const form     = document.getElementById('chatForm');
  const input    = document.getElementById('chatInput');
  const send     = document.getElementById('chatSend');
  const chips    = document.getElementById('welcomeChips');
  const reset    = document.getElementById('resetChat');

  // ───── Estado ─────
  const state = {
    phase: 'IDLE',
    currentContractId: null,
    currentContract: null,
  };

  function setPhase(next) {
    state.phase = next;
    updateInputPlaceholder();
  }

  function updateInputPlaceholder() {
    const map = {
      IDLE:               'Preguntale algo a CLARA…',
      SEARCHING:          'CLARA está buscando…',
      AWAITING_SELECTION: 'Elegí un contrato arriba o buscá otra cosa…',
      TRANSLATING:        'CLARA está traduciendo el contrato…',
      AWAITING_DECISION:  'Decidí arriba si analizar o ver otro contrato…',
      ANALYZING:          'CLARA está analizando a fondo…',
      ANALYZED:           'Preguntale lo que quieras sobre este contrato…',
      FOLLOWUP:           'Preguntale lo que quieras sobre este contrato…',
    };
    if (input) input.placeholder = map[state.phase] || 'Preguntale algo a CLARA…';

    const blocked = ['SEARCHING', 'TRANSLATING', 'ANALYZING'].includes(state.phase);
    if (input) input.disabled = blocked;
    if (send) send.disabled = blocked || !input.value.trim();
  }

  // ───── Auto-resize del textarea ─────
  function autoSize() {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 160) + 'px';
  }
  input.addEventListener('input', () => {
    autoSize();
    send.disabled = !input.value.trim() || ['SEARCHING', 'TRANSLATING', 'ANALYZING'].includes(state.phase);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  // ───── Welcome chips ─────
  if (chips) {
    chips.querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        input.value = c.dataset.prompt;
        autoSize();
        send.disabled = false;
        form.requestSubmit();
      });
    });
  }

  // ───── Reset ─────
  if (reset) {
    reset.addEventListener('click', () => {
      ui.resetStream();
      state.phase = 'IDLE';
      state.currentContractId = null;
      state.currentContract = null;
      input.value = '';
      autoSize();
      updateInputPlaceholder();
    });
  }

  // ───── Submit del form ─────
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    autoSize();

    if (state.phase === 'ANALYZED' || state.phase === 'FOLLOWUP') {
      handleFollowup(text);
    } else {
      handleSearch(text);
    }
  });

  // ───── Handler 1: búsqueda inicial / nueva búsqueda ─────
  async function handleSearch(query) {
    ui.hideWelcome();
    ui.appendUserMessage(query);

    setPhase('SEARCHING');
    const thinking = ui.appendThinking();

    try {
      const results = await api.searchContracts(query);
      thinking.remove();

      if (!results || results.length === 0) {
        ui.appendClaraMessage(
          `<p>No encontré contratos que coincidan con eso. Probá con un municipio (Bucaramanga, Floridablanca, Girón…), un tema (transporte escolar, alimentación, pavimentación) o el nombre de un contratista.</p>`
        );
        setPhase('IDLE');
        return;
      }

      ui.appendContractList(results, handleContractClick);
      setPhase('AWAITING_SELECTION');
    } catch (err) {
      thinking.remove();
      ui.appendClaraMessage(`<p>Hubo un problema buscando esos contratos. Intentá de nuevo en un momento.</p>`);
      setPhase('IDLE');
      console.error(err);
    }
  }

  // ───── Handler 2: click en una card de contrato ─────
  async function handleContractClick(contractId) {
    if (['TRANSLATING', 'ANALYZING'].includes(state.phase)) return;

    ui.highlightSelectedCard(contractId);
    state.currentContractId = contractId;

    setPhase('TRANSLATING');

    try {
      const contract = await api.getContract(contractId);
      state.currentContract = contract;
      ui.showContractInPanel(contract, handleSeeAnother);

      // Mensaje del usuario "implícito" (el click)
      ui.appendUserMessage(`Quiero ver: ${contract.entidad} — ${contract.objeto_corto}`);

      // Thinking + traducción streamed
      const thinking = ui.appendThinking();
      const translation = await api.audit({ contract_id: contractId, mode: 'translate' });
      thinking.remove();

      const { bubble } = ui.appendClaraMessage('');
      await ui.renderParagraphs(bubble, translation.paragraphs);

      // Después de traducir, la decisión
      setPhase('AWAITING_DECISION');
      ui.appendDecisionRow({
        onAnalyze:  () => handleAnalyze(),
        onAnother:  () => handleSeeAnother(),
      });
    } catch (err) {
      ui.appendClaraMessage(`<p>No pude cargar la traducción de ese contrato. Probá con otro.</p>`);
      setPhase('AWAITING_SELECTION');
      console.error(err);
    }
  }

  // ───── Handler 3: usuario decide analizar a fondo ─────
  async function handleAnalyze() {
    if (!state.currentContractId) return;
    setPhase('ANALYZING');

    const analyzingNode = ui.appendAnalyzing();

    try {
      const audit = await api.audit({ contract_id: state.currentContractId, mode: 'full' });
      ui.removeAnalyzing(analyzingNode);

      // Mensaje breve antes de los hallazgos
      ui.appendClaraMessage(
        `<p>Listo. <strong>Score CLARA: ${audit.score}/100</strong>. Te lo desgloso señal por señal — abrí cada bloque para ver el texto original del contrato y mi traducción al lado.</p>`
      );

      ui.appendFindings({
        contract: state.currentContract,
        score: audit.score,
        senales: audit.senales,
        derecho_peticion_md: audit.derecho_peticion_md,
        onFollowupHint: () => {
          input.focus();
          ui.scrollChatToBottom();
        },
        onDownloadDP: (md) => {
          const filename = `derecho-peticion-${state.currentContract.numero}.md`;
          ui.downloadMarkdown(filename, md);
        },
      });

      setPhase('FOLLOWUP');
    } catch (err) {
      ui.removeAnalyzing(analyzingNode);
      ui.appendClaraMessage(`<p>El análisis falló. Probá de nuevo en un momento.</p>`);
      setPhase('AWAITING_DECISION');
      console.error(err);
    }
  }

  // ───── Handler 4: usuario quiere ver otro contrato ─────
  function handleSeeAnother() {
    state.currentContractId = null;
    state.currentContract = null;
    ui.clearPanel();
    ui.appendClaraMessage(
      `<p>Dale. Decime qué otro contrato querés revisar — un tema, un municipio o el nombre de un contratista.</p>`
    );
    setPhase('IDLE');
    input.focus();
  }

  // ───── Handler 5: pregunta de follow-up sobre el contrato ─────
  async function handleFollowup(question) {
    if (!state.currentContractId) {
      // perdimos contexto, tratá como búsqueda
      handleSearch(question);
      return;
    }

    ui.appendUserMessage(question);
    setPhase('FOLLOWUP');
    const thinking = ui.appendThinking();

    try {
      const resp = await api.audit({
        contract_id: state.currentContractId,
        mode: 'followup',
        question,
      });
      thinking.remove();

      const { bubble } = ui.appendClaraMessage('');
      const paragraphs = resp.answer.split(/\n\n+/);
      await ui.renderParagraphs(bubble, paragraphs);
    } catch (err) {
      thinking.remove();
      ui.appendClaraMessage(`<p>No pude responder esa pregunta ahora mismo.</p>`);
      console.error(err);
    }
  }

  // ───── Init ─────
  ui.refreshIcons();
  updateInputPlaceholder();
  input.focus();
})();
