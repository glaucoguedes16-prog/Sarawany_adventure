import { ITEMS_DATA } from '../data/items.js';
import { SPECIES_DATA } from '../data/species.js';
import { BIOMES_DATA } from '../data/biomes.js';
import { SARAWANY_EXPRESSIONS } from '../data/dialogues.js';
import { SaveSystem } from '../systems/SaveSystem.js';

export class HUD {
  constructor(assets, callbacks) {
    this.assets = assets;
    this.cb = callbacks;

    this.hudTop = document.getElementById('hudTop');
    this.toolbelt = document.getElementById('toolbelt');
    this.interactToast = document.getElementById('interactToast');
    this.dialogueBox = document.getElementById('dialogueBox');
    this.modalBackdrop = document.getElementById('modalBackdrop');
    this.modalTitle = document.getElementById('modalTitle');
    this.modalBody = document.getElementById('modalBody');

    this.hudPortrait = document.getElementById('hudPortrait').getContext('2d');
    this.dlgPlayerCanvas = document.getElementById('dlgPlayerCanvas').getContext('2d');
    this.dlgNpcCanvas = document.getElementById('dlgNpcCanvas').getContext('2d');
    this.hudPortrait.imageSmoothingEnabled = false;
    this.dlgPlayerCanvas.imageSmoothingEnabled = false;
    this.dlgNpcCanvas.imageSmoothingEnabled = false;

    this.gameplayVisible = false;
    this.touchMode = SaveSystem.getSettings().touchMode || 'auto';

    // Typewriter state for RPG Dialogue Box
    this.dlgState = {
      active: false,
      line: null,
      fullText: '',
      visibleChars: 0,
      charTimer: 0,
      blipCounter: 0,
      choicesRendered: false
    };

    this._bindEvents();
    this._syncTouchButtonBadge();
  }

  _bindEvents() {
    document.getElementById('btnJournal')?.addEventListener('click', () => this.openJournal());
    document.getElementById('btnInventory')?.addEventListener('click', () => this.openInventory());
    document.getElementById('btnMap')?.addEventListener('click', () => this.openMap());
    document.getElementById('btnTouchToggle')?.addEventListener('click', () => this.cycleTouchMode());
    document.getElementById('btnAudio')?.addEventListener('click', () => this.cb.onToggleAudio());
    document.getElementById('btnPause')?.addEventListener('click', () => this.openPauseMenu());
    document.getElementById('modalCloseBtn')?.addEventListener('click', () => this.closeModal());

    document.getElementById('dialogueClickableArea')?.addEventListener('click', (e) => {
      if (e.target.closest('.dialogue-choice-btn')) return;
      this.cb.onNextDialogue();
    });
    document.getElementById('dialogueNextBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.cb.onNextDialogue();
    });

    window.addEventListener('resize', () => this._updateTouchControlsVisibility());
  }

  cycleTouchMode() {
    const order = ['auto', 'on', 'off'];
    const next = order[(order.indexOf(this.touchMode) + 1) % order.length];
    this.touchMode = next;
    const settings = SaveSystem.getSettings();
    SaveSystem.saveSettings({ ...settings, touchMode: next });
    this._syncTouchButtonBadge();
    this._updateTouchControlsVisibility();
  }

  _syncTouchButtonBadge() {
    const btn = document.getElementById('btnTouchToggle');
    if (!btn) return;
    const labels = { auto: 'Controles Touch: Auto', on: 'Controles Touch: Ativado', off: 'Controles Touch: Oculto' };
    btn.title = labels[this.touchMode] || labels.auto;
    btn.style.borderColor = this.touchMode === 'on' ? 'var(--accent-green)' : '';
  }

  _updateTouchControlsVisibility() {
    const touchEl = document.getElementById('touchControls');
    if (!touchEl) return;
    if (!this.gameplayVisible || this.dlgState.active) {
      touchEl.classList.add('hidden');
      return;
    }
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 920;
    const shouldShow = this.touchMode === 'on' || (this.touchMode === 'auto' && isTouchDevice);
    touchEl.classList.toggle('hidden', !shouldShow);
  }

  setGameplayVisible(visible) {
    this.gameplayVisible = Boolean(visible);
    this.hudTop.classList.toggle('hidden', !this.gameplayVisible);
    this.toolbelt.classList.toggle('hidden', !this.gameplayVisible);
    if (!this.gameplayVisible) {
      this.setPrompt(null);
    }
    this._updateTouchControlsVisibility();
  }

  update(state, biome, mission, collectedInStage, exprIndex = 0) {
    const stagePrefix = biome.id === 0 ? biome.code : `Fase ${biome.id}`;
    document.getElementById('hudStageBadge').textContent = `${stagePrefix}: ${biome.shortName}`;
    document.getElementById('hpFill').style.width = `${Math.max(0, (state.hp / state.maxHp) * 100)}%`;
    document.getElementById('hpVal').textContent = `${Math.ceil(state.hp)}/${state.maxHp}`;
    document.getElementById('enFill').style.width = `${Math.max(0, (state.en / state.maxEn) * 100)}%`;
    document.getElementById('enVal').textContent = `${Math.ceil(state.en)}/${state.maxEn}`;

    document.getElementById('hudScore').textContent = state.score;
    document.getElementById('hudSpeciesCount').textContent = `${state.discoveredSpecies.length}/${SPECIES_DATA.length}`;

    if (mission) {
      document.getElementById('hudQuestTitle').textContent = mission.title;
      const labDone = state.completedQuizzes.includes(biome.labStation.quizId);
      const clampedCollected = Math.min(collectedInStage, mission.requiredCollectibles);
      document.getElementById('hudCollectedBadge').textContent = `🧪 ${clampedCollected}/${mission.requiredCollectibles}`;
      document.getElementById('hudQuestProgress').textContent =
        `Amostras: ${clampedCollected}/${mission.requiredCollectibles} • ${biome.isUrban ? 'Check-in UEPB' : 'Lab'}: ${labDone ? 'OK' : 'Pendente'}`;

      const totalSteps = mission.requiredCollectibles + (mission.requiresQuiz ? 1 : 0);
      const doneSteps = clampedCollected + (labDone ? 1 : 0);
      const pct = Math.min(100, Math.round((doneSteps / Math.max(1, totalSteps)) * 100));
      document.getElementById('hudMissionBar').style.width = `${pct}%`;
    }

    // Draw Sarawany expression in top HUD portrait
    this._drawSarawanyExpression(this.hudPortrait, 64, exprIndex);
    this._renderToolbelt(state);
  }

  _drawSarawanyExpression(ctx2d, size, exprIndex = 0) {
    const exprImg = this.assets.images.expressions;
    if (!exprImg) return;
    const totalFrames = Math.max(1, Math.floor(exprImg.width / 96));
    const safeIdx = Math.max(0, Math.min(totalFrames - 1, Number(exprIndex) || 0));
    ctx2d.clearRect(0, 0, size, size);
    ctx2d.drawImage(exprImg, safeIdx * 96, 0, 96, 96, 0, 0, size, size);
  }

  _drawNpcPortrait(ctx2d, size, portraitIndex = 0) {
    const sheet = this.assets.images.npcPortraits;
    if (!sheet) return;
    const cols = Math.max(1, Math.floor(sheet.width / 96));
    const rows = Math.max(1, Math.floor(sheet.height / 96));
    const maxIdx = cols * rows - 1;
    const safeIdx = Math.max(0, Math.min(maxIdx, Number(portraitIndex) || 0));
    const sx = (safeIdx % cols) * 96;
    const sy = Math.floor(safeIdx / cols) * 96;
    ctx2d.clearRect(0, 0, size, size);
    ctx2d.drawImage(sheet, sx, sy, 96, 96, 0, 0, size, size);
  }

  _renderToolbelt(state) {
    const slots = [
      { key: 1, itemId: 'field_journal' },
      { key: 2, itemId: 'reagent_vial' },
      { key: 3, itemId: 'hand_lens' },
      { key: 4, itemId: 'field_camera' },
      { key: 5, itemId: 'bio_crystal' }
    ];

    this.toolbelt.innerHTML = '';
    for (const sl of slots) {
      const invEntry = state.inventory.find((i) => i.itemId === sl.itemId);
      const qty = invEntry ? invEntry.qty : 0;
      const meta = ITEMS_DATA[sl.itemId];

      const btn = document.createElement('button');
      btn.className = `tool-slot ${state.activeToolSlot === sl.key ? 'active' : ''}`;
      btn.title = `${meta.name} [${sl.key}]`;
      btn.onclick = () => this.cb.onSelectTool(sl.key);

      const cvs = document.createElement('canvas');
      cvs.width = 24;
      cvs.height = 24;
      const c2d = cvs.getContext('2d');
      c2d.imageSmoothingEnabled = false;
      if (this.assets.images.items) {
        c2d.drawImage(this.assets.images.items, meta.iconIndex * 24, 0, 24, 24, 0, 0, 24, 24);
      }

      const kSpan = document.createElement('span');
      kSpan.className = 'tool-key';
      kSpan.textContent = sl.key;

      btn.appendChild(kSpan);
      btn.appendChild(cvs);

      if (qty > 1 || sl.itemId === 'bio_crystal') {
        const qSpan = document.createElement('span');
        qSpan.className = 'tool-qty';
        qSpan.textContent = qty;
        btn.appendChild(qSpan);
      }

      this.toolbelt.appendChild(btn);
    }
  }

  setPrompt(text) {
    if (!text) {
      this.interactToast.classList.add('hidden');
    } else {
      this.interactToast.textContent = text;
      this.interactToast.classList.remove('hidden');
    }
  }

  showDialogue(line, partnerNpc = null) {
    if (!line) {
      this.dlgState.active = false;
      this.dlgState.line = null;
      this.dialogueBox.classList.add('hidden');
      this._updateTouchControlsVisibility();
      return;
    }

    this.dlgState.active = true;
    this.dlgState.line = line;
    this.dlgState.fullText = line.text || '';
    this.dlgState.visibleChars = 0;
    this.dlgState.charTimer = 0;
    this.dlgState.blipCounter = 0;
    this.dlgState.choicesRendered = false;

    this.dialogueBox.classList.remove('hidden');
    this._updateTouchControlsVisibility();

    const isPlayer = line.isPlayer !== undefined
      ? Boolean(line.isPlayer)
      : (line.speaker || '').toLowerCase() === 'sarawany';

    const sarawanyExpr = isPlayer ? (line.expr ?? 0) : (line.playerExpr ?? 0);
    const exprMeta = SARAWANY_EXPRESSIONS[sarawanyExpr] || SARAWANY_EXPRESSIONS[0];

    document.getElementById('dialogueSpeaker').textContent = line.speaker || 'Sarawany';
    document.getElementById('dialogueRole').textContent = line.role || (isPlayer ? 'Estudante de Biologia • UEPB' : '');
    document.getElementById('dialogueExprTag').textContent = isPlayer
      ? `Sarawany: ${exprMeta.label}`
      : 'Falando';

    // Left slot: Sarawany portrait with corresponding expression
    const leftSlot = document.getElementById('dlgLeftSlot');
    const rightSlot = document.getElementById('dlgRightSlot');
    this._drawSarawanyExpression(this.dlgPlayerCanvas, 96, sarawanyExpr);

    const npcPortraitIdx = line.portraitIndex ?? partnerNpc?.portraitIndex;
    const hasNpc = !isPlayer || npcPortraitIdx !== undefined;

    if (hasNpc) {
      rightSlot.classList.remove('hidden');
      this._drawNpcPortrait(this.dlgNpcCanvas, 96, npcPortraitIdx ?? 0);
      document.getElementById('dlgNpcLabel').textContent = !isPlayer
        ? (line.shortName || line.speaker || 'Morador')
        : (partnerNpc?.shortName || partnerNpc?.name || 'Interlocutor');
    } else {
      rightSlot.classList.add('hidden');
    }

    if (isPlayer) {
      leftSlot.classList.add('speaking');
      leftSlot.classList.remove('listening');
      rightSlot.classList.add('listening');
      rightSlot.classList.remove('speaking');
    } else {
      leftSlot.classList.add('listening');
      leftSlot.classList.remove('speaking');
      rightSlot.classList.add('speaking');
      rightSlot.classList.remove('listening');
    }

    document.getElementById('dialogueText').textContent = '';
    document.getElementById('dialogueChoices').innerHTML = '';
    document.getElementById('dialogueNextBtn').classList.remove('hidden');
    document.getElementById('dialogueHint').textContent = 'Toque ou pressione [E] para acelerar';
  }

  isDialogueTyping() {
    return this.dlgState.active && this.dlgState.visibleChars < this.dlgState.fullText.length;
  }

  hasPendingDialogueChoices() {
    return (
      this.dlgState.active &&
      !this.isDialogueTyping() &&
      Array.isArray(this.dlgState.line?.choices) &&
      this.dlgState.line.choices.length > 0
    );
  }

  completeDialogueTyping() {
    if (!this.dlgState.active) return;
    this.dlgState.visibleChars = this.dlgState.fullText.length;
    document.getElementById('dialogueText').textContent = this.dlgState.fullText;
    this._onDialogueLineRevealed();
  }

  updateDialogue(dt, audio) {
    if (!this.dlgState.active) return;
    if (this.dlgState.visibleChars >= this.dlgState.fullText.length) return;

    const charsPerSec = 44;
    this.dlgState.charTimer += dt * charsPerSec;
    const add = Math.floor(this.dlgState.charTimer);
    if (add > 0) {
      this.dlgState.charTimer -= add;
      this.dlgState.visibleChars = Math.min(this.dlgState.fullText.length, this.dlgState.visibleChars + add);
      document.getElementById('dialogueText').textContent = this.dlgState.fullText.slice(0, this.dlgState.visibleChars);

      this.dlgState.blipCounter += add;
      if (audio && this.dlgState.blipCounter >= 3) {
        this.dlgState.blipCounter = 0;
        const isPlayer = this.dlgState.line?.isPlayer || this.dlgState.line?.speaker === 'Sarawany';
        audio.playTextBlip(isPlayer ? 610 : 440);
      }

      if (this.dlgState.visibleChars >= this.dlgState.fullText.length) {
        this._onDialogueLineRevealed();
      }
    }
  }

  _onDialogueLineRevealed() {
    if (this.dlgState.choicesRendered) return;
    this.dlgState.choicesRendered = true;

    const choices = this.dlgState.line?.choices;
    const choicesBox = document.getElementById('dialogueChoices');
    const nextBtn = document.getElementById('dialogueNextBtn');
    const hint = document.getElementById('dialogueHint');

    choicesBox.innerHTML = '';
    if (Array.isArray(choices) && choices.length > 0) {
      nextBtn.classList.add('hidden');
      hint.textContent = 'Escolha uma resposta acima (ou teclas [1-3])';
      choices.forEach((choice, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dialogue-choice-btn';
        btn.innerHTML = `<span class="dialogue-choice-bullet">[${idx + 1}]</span><span>${choice.label}</span>`;
        btn.onclick = (ev) => {
          ev.stopPropagation();
          this.cb.onSelectChoice(idx);
        };
        choicesBox.appendChild(btn);
      });
    } else {
      nextBtn.classList.remove('hidden');
      hint.textContent = 'Toque ou pressione [E] para continuar';
    }
  }

  openModal(title, htmlOrNode) {
    this.cb.onPauseChange(true);
    this.modalTitle.textContent = title;
    this.modalBody.innerHTML = '';
    if (typeof htmlOrNode === 'string') {
      this.modalBody.innerHTML = htmlOrNode;
    } else {
      this.modalBody.appendChild(htmlOrNode);
    }
    this.modalBackdrop.classList.remove('hidden');
  }

  closeModal() {
    this.modalBackdrop.classList.add('hidden');
    this.cb.onPauseChange(false);
  }

  openJournal() {
    const state = this.cb.getState();
    const wrap = document.createElement('div');
    wrap.innerHTML = `<p style="color:var(--text-muted);font-size:13px;">Espécies catalogadas: <strong style="color:var(--accent-green)">${state.discoveredSpecies.length} / ${SPECIES_DATA.length}</strong>. Fotografe fauna com a Câmera [4] e colete amostras botânicas para expandir o diário.</p>`;

    const grid = document.createElement('div');
    grid.className = 'grid-cards';

    for (const sp of SPECIES_DATA) {
      const unlocked = state.discoveredSpecies.includes(sp.id);
      const biomeLabel = sp.biome === 0 ? 'Prólogo (Tancredo - Rocinha)' : `Bioma ${sp.biome}`;
      const card = document.createElement('div');
      card.className = `bio-card ${unlocked ? 'discovered' : ''}`;
      card.innerHTML = unlocked
        ? `<h4>${sp.name}</h4>
           <div class="sci-name">${sp.scientific} • ${sp.kingdom} • ${biomeLabel}</div>
           <p><strong>Papel ecológico:</strong> ${sp.role}</p>
           <p>${sp.notes}</p>`
        : `<h4>??? Espécie Não Catalogada</h4>
           <div class="sci-name">${biomeLabel}</div>
           <p>Explore a região correspondente e utilize sua câmera ou coletor de amostras.</p>`;
      grid.appendChild(card);
    }
    wrap.appendChild(grid);
    this.openModal('📖 Diário Biológico de Sarawany', wrap);
  }

  openInventory() {
    const state = this.cb.getState();
    const wrap = document.createElement('div');
    wrap.innerHTML = `<p style="color:var(--text-muted);font-size:13px;">Equipamentos de pesquisa e espécimes armazenados na mochila de Sarawany.</p>`;

    const grid = document.createElement('div');
    grid.className = 'grid-cards';

    for (const entry of state.inventory) {
      const meta = ITEMS_DATA[entry.itemId];
      if (!meta) continue;
      const card = document.createElement('div');
      card.className = 'bio-card discovered';
      card.innerHTML = `
        <h4>${meta.name} (x${entry.qty})</h4>
        <div class="sci-name">Categoria: ${meta.category.toUpperCase()}</div>
        <p>${meta.description}</p>
      `;
      if (meta.healHp) {
        const useBtn = document.createElement('button');
        useBtn.className = 'pixel-btn primary-btn small-btn';
        useBtn.textContent = 'Usar Catalisador (+35 HP / +45 EN)';
        useBtn.onclick = () => {
          this.cb.onUseConsumable(meta.id);
          this.openInventory();
        };
        card.appendChild(useBtn);
      }
      grid.appendChild(card);
    }
    wrap.appendChild(grid);
    this.openModal('🎒 Mochila & Amostras Coletadas', wrap);
  }

  openMap() {
    const state = this.cb.getState();
    const wrap = document.createElement('div');
    wrap.innerHTML = `<p style="color:var(--text-muted);font-size:13px;">Selecione uma região desbloqueada para viajar até a estação de campo correspondente.</p>`;

    const grid = document.createElement('div');
    grid.className = 'grid-cards';

    for (const b of BIOMES_DATA) {
      const unlocked = state.unlockedStages.includes(b.id);
      const done = state.completedStages.includes(b.id);
      const card = document.createElement('div');
      card.className = `bio-card ${unlocked ? 'discovered' : ''}`;
      card.innerHTML = `
        <h4>${b.code}: ${b.shortName} ${done ? '✅' : ''}</h4>
        <div class="sci-name">${b.name}</div>
        <p>${b.description}</p>
      `;
      const btn = document.createElement('button');
      btn.className = `pixel-btn ${unlocked ? 'primary-btn' : ''} small-btn`;
      btn.disabled = !unlocked;
      btn.textContent = unlocked ? (state.currentStage === b.id ? 'Região Atual' : 'Viajar para Região') : '🔒 Bloqueado';
      btn.onclick = () => {
        this.closeModal();
        this.cb.onSelectStage(b.id);
      };
      card.appendChild(btn);
      grid.appendChild(card);
    }

    wrap.appendChild(grid);
    this.openModal('🗺️ Mapa de Expedição — Comunidade & Biomas', wrap);
  }

  openLabQuiz(quiz, onAnswer) {
    const wrap = document.createElement('div');
    wrap.innerHTML = `<p style="font-size:15px;line-height:1.5;color:var(--text-main);">${quiz.question}</p>`;
    const feedback = document.createElement('div');
    feedback.style.marginTop = '10px';

    quiz.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'pixel-btn';
      btn.style.textAlign = 'left';
      btn.style.width = '100%';
      btn.textContent = `${String.fromCharCode(65 + idx)}) ${opt}`;
      btn.onclick = () => {
        const correct = idx === quiz.correctIndex;
        feedback.innerHTML = `<p style="color:${correct ? 'var(--accent-green)' : 'var(--accent-danger)'};font-weight:bold;">${
          correct ? quiz.explanation : 'Resposta incorreta! Revise as anotações do Diário de Campo e tente novamente.'
        }</p>`;
        if (correct) {
          onAnswer(true);
          setTimeout(() => this.closeModal(), 1500);
        }
      };
      wrap.appendChild(btn);
    });

    wrap.appendChild(feedback);
    this.openModal(`🔬 ${quiz.title}`, wrap);
  }

  openPauseMenu() {
    const state = this.cb.getState();
    const wrap = document.createElement('div');

    const topActions = document.createElement('div');
    topActions.style.display = 'flex';
    topActions.style.gap = '8px';
    topActions.style.flexWrap = 'wrap';

    const btnExport = document.createElement('button');
    btnExport.className = 'pixel-btn small-btn';
    btnExport.textContent = '💾 Exportar Save (.JSON)';
    btnExport.onclick = () => SaveSystem.exportJSON(state);

    const btnImport = document.createElement('button');
    btnImport.className = 'pixel-btn small-btn';
    btnImport.textContent = '📂 Importar Save (.JSON)';
    btnImport.onclick = () => {
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = '.json,application/json';
      fileInput.onchange = async (ev) => {
        const file = ev.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          const parsed = JSON.parse(text);
          const normalized = SaveSystem.normalizeState(parsed);
          SaveSystem.saveSlot(1, normalized);
          this.cb.onLoadState(normalized);
          this.closeModal();
        } catch {
          alert('Arquivo de save JSON inválido.');
        }
      };
      fileInput.click();
    };

    const btnTitle = document.createElement('button');
    btnTitle.className = 'pixel-btn danger-btn small-btn';
    btnTitle.textContent = '🏠 Voltar à Tela Inicial';
    btnTitle.onclick = () => {
      this.closeModal();
      this.cb.onReturnTitle();
    };

    topActions.appendChild(btnExport);
    topActions.appendChild(btnImport);
    topActions.appendChild(btnTitle);
    wrap.appendChild(topActions);

    const slotsHeader = document.createElement('h3');
    slotsHeader.textContent = 'Slots de Salvamento Local (Auto-Save no Slot 1)';
    slotsHeader.style.fontFamily = 'var(--font-pixel)';
    slotsHeader.style.fontSize = '14px';
    wrap.appendChild(slotsHeader);

    for (const s of SaveSystem.listSlots()) {
      const row = document.createElement('div');
      row.className = 'save-slot-row';
      const stageLabel = s.data
        ? (s.data.currentStage === 0 ? 'Prólogo (Tancredo)' : `Fase ${s.data.currentStage}`)
        : '';
      const info = s.data
        ? `${stageLabel} • ${s.data.score} pts • ${s.data.discoveredSpecies.length}/${SPECIES_DATA.length} espécies • ${s.data.unlockedStages.length} fases desbloqueadas (${new Date(s.data.updatedAt).toLocaleString('pt-BR')})`
        : 'Slot Vazio';
      row.innerHTML = `<div><strong>Slot ${s.slot}</strong><div style="font-size:12px;color:var(--text-muted)">${info}</div></div>`;

      const btns = document.createElement('div');
      btns.style.display = 'flex';
      btns.style.gap = '6px';

      const saveBtn = document.createElement('button');
      saveBtn.className = 'pixel-btn primary-btn small-btn';
      saveBtn.textContent = 'Salvar';
      saveBtn.onclick = () => {
        SaveSystem.saveSlot(s.slot, state);
        this.openPauseMenu();
      };

      const loadBtn = document.createElement('button');
      loadBtn.className = 'pixel-btn small-btn';
      loadBtn.textContent = 'Carregar';
      loadBtn.disabled = !s.data;
      loadBtn.onclick = () => {
        if (s.data) {
          this.cb.onLoadState(s.data);
          this.closeModal();
        }
      };

      btns.appendChild(saveBtn);
      btns.appendChild(loadBtn);
      row.appendChild(btns);
      wrap.appendChild(row);
    }

    this.openModal('⚙️ Menu da Expedição & Salvamento', wrap);
  }
}
