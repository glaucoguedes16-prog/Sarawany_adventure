import { BIOMES_DATA } from '../data/biomes.js';
import { ITEMS_DATA } from '../data/items.js';
import { SPECIES_DATA } from '../data/species.js';
import { MISSIONS_DATA, LAB_QUIZZES } from '../data/missions.js';
import { DIALOGUES_DATA } from '../data/dialogues.js';
import { SaveSystem } from '../systems/SaveSystem.js';
import { PhysicsEngine } from '../physics/PhysicsEngine.js';
import { Sarawany } from '../characters/Sarawany.js';
import { FaunaEntity, CollectibleEntity } from '../characters/Entities.js';
import { LevelRenderer } from '../levels/LevelRenderer.js';
import { HUD } from '../ui/HUD.js';

export class GameEngine {
  constructor(canvas, assets, input, audio) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.assets = assets;
    this.input = input;
    this.audio = audio;

    this.mode = 'title'; // 'title' | 'playing' | 'victory_campaign'
    this.paused = false;
    this.time = 0;
    this.camX = 0;
    this.defeatRespawnTimer = 0;

    this.state = SaveSystem.loadSlot(1) || SaveSystem.createDefaultState();
    this.player = new Sarawany(assets.json.sarawanyAnim);
    this.renderer = new LevelRenderer();

    this.activeDialogue = null;
    this.dialogueIndex = 0;
    this.dialoguePartnerNpc = null;

    this.hud = new HUD(assets, {
      getState: () => this.state,
      onPauseChange: (p) => { this.paused = p; if (p) this.input.resetTouch(); },
      onSelectTool: (slot) => { this.state.activeToolSlot = slot; },
      onToggleAudio: () => {
        const nextMute = !this.audio.muted;
        this.audio.setMuted(nextMute);
        const btn = document.getElementById('btnAudio');
        if (btn) btn.textContent = nextMute ? '🔇' : '🔊';
      },
      onUseConsumable: (itemId) => this._useConsumable(itemId),
      onSelectStage: (stageId) => this.loadStage(stageId, true),
      onNextDialogue: () => this._advanceDialogue(),
      onSelectChoice: (choiceIndex) => this._selectDialogueChoice(choiceIndex),
      onLoadState: (loaded) => {
        this.state = SaveSystem.normalizeState(loaded);
        this.loadStage(this.state.currentStage, false);
      },
      onReturnTitle: () => {
        this.mode = 'title';
        this.activeDialogue = null;
        this.hud.showDialogue(null);
        this.hud.setGameplayVisible(false);
      }
    });

    this.currentBiome = BIOMES_DATA[0];
    this.platforms = [];
    this.collectibles = [];
    this.fauna = [];
    this._bindCanvasTitleClick();

    // Expose safe diagnostic reference for verification
    window.__SARAWANY_GAME__ = this;
  }

  _bindCanvasTitleClick() {
    this.canvas.addEventListener('click', (e) => {
      this.audio.unlock();
      if (this.mode !== 'title' && this.mode !== 'victory_campaign') return;
      const rect = this.canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
      const cy = ((e.clientY - rect.top) / rect.height) * this.canvas.height;

      if (this.mode === 'title') {
        // New expedition button area -> Starts at Stage 0: Tancredo - Rocinha
        if (cx >= 330 && cx <= 630 && cy >= 355 && cy <= 405) {
          this.state = SaveSystem.createDefaultState();
          this.startPlaying(0, true);
        } else if (cx >= 330 && cx <= 630 && cy >= 418 && cy <= 468) {
          const saved = SaveSystem.loadSlot(1);
          if (saved) this.state = saved;
          this.startPlaying(this.state.currentStage ?? 0, false);
        }
      } else if (this.mode === 'victory_campaign') {
        this.mode = 'title';
      }
    });
  }

  startPlaying(stageId = 0, introDialogue = true) {
    this.mode = 'playing';
    this.hud.setGameplayVisible(true);
    this.loadStage(stageId, introDialogue);
  }

  loadStage(stageId, playIntro = true) {
    const biome = BIOMES_DATA.find((b) => b.id === stageId) || BIOMES_DATA[0];
    this.currentBiome = biome;
    this.state.currentStage = biome.id;
    if (!this.state.unlockedStages.includes(biome.id)) {
      this.state.unlockedStages.push(biome.id);
      this.state.unlockedStages.sort((a, b) => a - b);
    }

    this.audio.setStageMode(Boolean(biome.isUrban));

    this.platforms = biome.platforms.map((p) => ({ ...p }));
    this.collectibles = biome.collectibles.map((c) => {
      const ent = new CollectibleEntity(c);
      if (this.state.collectedIds.includes(c.id)) ent.collected = true;
      return ent;
    });
    this.fauna = biome.fauna.map((f) => new FaunaEntity(f));

    this.player.resetAt(biome.spawn);
    this.camX = 0;
    this.defeatRespawnTimer = 0;

    this._syncMissionState();

    const introId = biome.id === 0 ? 'stage0_intro' : biome.npc?.dialogueId;
    if (playIntro && introId) {
      this._startDialogue(introId, biome.id === 0 ? null : biome.npc);
    } else {
      this.activeDialogue = null;
      this.hud.showDialogue(null);
    }
    SaveSystem.saveSlot(1, this.state);
  }

  _getStageNpcs() {
    if (Array.isArray(this.currentBiome.npcs) && this.currentBiome.npcs.length > 0) {
      return this.currentBiome.npcs;
    }
    return this.currentBiome.npc ? [this.currentBiome.npc] : [];
  }

  _startDialogue(dialogueId, partnerNpc = null) {
    const sourceLines = DIALOGUES_DATA[dialogueId];
    if (!sourceLines || !sourceLines.length) return;
    // Clone dialogue lines so interactive choice responses can be injected cleanly
    this.activeDialogue = sourceLines.map((ln) => ({ ...ln }));
    this.dialogueIndex = 0;
    this.dialoguePartnerNpc = partnerNpc || null;

    if (partnerNpc?.id && !this.state.talkedNpcs.includes(partnerNpc.id)) {
      this.state.talkedNpcs.push(partnerNpc.id);
      this.state.score += 40;
      SaveSystem.saveSlot(1, this.state);
    }

    this.input.resetTouch();
    this._applyDialogueLine(this.activeDialogue[0]);
  }

  _applyDialogueLine(line) {
    const isPlayer = line.isPlayer !== undefined
      ? Boolean(line.isPlayer)
      : (line.speaker || '').toLowerCase() === 'sarawany';
    const sarawanyExpr = isPlayer ? (line.expr ?? 0) : (line.playerExpr ?? 0);
    this.player.expression = sarawanyExpr;
    this.hud.showDialogue(line, this.dialoguePartnerNpc);
  }

  _selectDialogueChoice(choiceIndex) {
    if (!this.activeDialogue) return;
    const currentLine = this.activeDialogue[this.dialogueIndex];
    const choices = currentLine?.choices;
    if (!Array.isArray(choices) || !choices[choiceIndex]) return;

    const chosen = choices[choiceIndex];
    if (typeof chosen.expr === 'number') {
      this.player.expression = chosen.expr;
    }
    if (chosen.scoreBonus) {
      this.state.score += chosen.scoreBonus;
      this.audio.playSfx('discovery');
    }
    if (chosen.healEn) {
      this.state.en = Math.min(this.state.maxEn, this.state.en + chosen.healEn);
    }

    // Remove choices from current line so re-entry won't re-ask
    delete currentLine.choices;

    if (Array.isArray(chosen.response) && chosen.response.length > 0) {
      const injected = chosen.response.map((r) => ({ ...r }));
      this.activeDialogue.splice(this.dialogueIndex + 1, 0, ...injected);
    }

    SaveSystem.saveSlot(1, this.state);
    this._advanceDialogue(true);
  }

  _advanceDialogue(forceNext = false) {
    if (!this.activeDialogue) return;

    if (!forceNext && this.hud.isDialogueTyping()) {
      this.hud.completeDialogueTyping();
      return;
    }

    if (!forceNext && this.hud.hasPendingDialogueChoices()) {
      return;
    }

    this.dialogueIndex++;
    if (this.dialogueIndex >= this.activeDialogue.length) {
      this.activeDialogue = null;
      this.dialoguePartnerNpc = null;
      this.player.expression = 0;
      this.hud.showDialogue(null);
    } else {
      this._applyDialogueLine(this.activeDialogue[this.dialogueIndex]);
    }
  }

  _addItem(itemId, qty = 1) {
    const existing = this.state.inventory.find((i) => i.itemId === itemId);
    if (existing) existing.qty += qty;
    else this.state.inventory.push({ itemId, qty });

    const meta = ITEMS_DATA[itemId];
    if (meta?.speciesId && !this.state.discoveredSpecies.includes(meta.speciesId)) {
      this.state.discoveredSpecies.push(meta.speciesId);
      this.audio.playSfx('discovery');
      this.state.score += 120;
    }
  }

  _useConsumable(itemId) {
    const idx = this.state.inventory.findIndex((i) => i.itemId === itemId && i.qty > 0);
    const meta = ITEMS_DATA[itemId];
    if (idx === -1 || !meta?.healHp) return;
    this.state.inventory[idx].qty--;
    if (this.state.inventory[idx].qty <= 0) {
      this.state.inventory.splice(idx, 1);
    }
    this.state.hp = Math.min(this.state.maxHp, this.state.hp + meta.healHp);
    this.state.en = Math.min(this.state.maxEn, this.state.en + (meta.healEn || 0));
    this.audio.playSfx('collect');
    SaveSystem.saveSlot(1, this.state);
  }

  _getCollectedCountInStage() {
    return this.currentBiome.collectibles.filter((c) => this.state.collectedIds.includes(c.id)).length;
  }

  _syncMissionState() {
    const stageId = this.currentBiome.id;
    const mission = MISSIONS_DATA[stageId];
    if (!mission) return;
    const collectedCount = this._getCollectedCountInStage();
    const quizCompleted = this.state.completedQuizzes.includes(this.currentBiome.labStation.quizId);
    const stageCompleted = this.state.completedStages.includes(stageId);

    if (!this.state.missions) this.state.missions = {};
    this.state.missions[stageId] = {
      id: mission.id,
      stageId,
      title: mission.title,
      status: stageCompleted ? 'completed' : 'in_progress',
      collectedCount,
      requiredCollectibles: mission.requiredCollectibles,
      quizCompleted
    };
  }

  _isStageMissionComplete() {
    const mission = MISSIONS_DATA[this.currentBiome.id];
    const count = this._getCollectedCountInStage();
    const labOk = !mission.requiresQuiz || this.state.completedQuizzes.includes(this.currentBiome.labStation.quizId);
    return count >= mission.requiredCollectibles && labOk;
  }

  update(dt) {
    this.time += dt;
    if (this.canvas) {
      this.canvas.style.cursor = (this.mode === 'title' || this.mode === 'victory_campaign') ? 'pointer' : 'default';
    }

    if (this.mode === 'title') {
      if (this.input.consumePress(['Enter', 'Space'])) {
        this.audio.unlock();
        this.startPlaying(this.state.currentStage ?? 0, true);
      }
      this.input.endFrame();
      return;
    }

    if (this.mode === 'victory_campaign') {
      if (this.input.consumePress(['Enter', 'Space'])) {
        this.mode = 'title';
      }
      this.input.endFrame();
      return;
    }

    // Shortcuts
    if (this.input.consumePress(['KeyJ'])) this.hud.openJournal();
    if (this.input.consumePress(['KeyI'])) this.hud.openInventory();
    if (this.input.consumePress(['KeyM'])) this.hud.openMap();
    if (this.input.consumePress(['KeyP', 'Escape'])) {
      if (this.paused) this.hud.closeModal();
      else this.hud.openPauseMenu();
    }

    if (this.paused) {
      this.input.endFrame();
      return;
    }

    if (this.activeDialogue) {
      this.hud.updateDialogue(dt, this.audio);
      if (this.hud.hasPendingDialogueChoices()) {
        for (let c = 1; c <= 3; c++) {
          if (this.input.consumePress([`Digit${c}`])) {
            this._selectDialogueChoice(c - 1);
            break;
          }
        }
      } else if (this.input.consumePress(['KeyE', 'Enter', 'Space'])) {
        this._advanceDialogue();
      }
      this.input.endFrame();
      return;
    }

    for (let k = 1; k <= 5; k++) {
      if (this.input.consumePress([`Digit${k}`])) {
        this.state.activeToolSlot = k;
        if (k === 1) this.hud.openJournal();
        if (k === 5) this._useConsumable('bio_crystal');
      }
    }

    if (this.defeatRespawnTimer > 0) {
      this.defeatRespawnTimer = Math.max(0, this.defeatRespawnTimer - dt);
      if (this.defeatRespawnTimer === 0) {
        this.state.hp = this.state.maxHp;
        this.player.resetAt(this.currentBiome.spawn);
      }
      this.input.endFrame();
      return;
    }

    // Physics & Entities
    this.input.update(dt);
    PhysicsEngine.updatePlatforms(this.platforms, dt);
    this.player.update(dt, this.input, this.audio, this.state);
    PhysicsEngine.moveEntity(this.player, this.platforms, this.currentBiome.width, this.currentBiome.height, dt);

    if (this.player.fellOut) {
      if (!this.currentBiome.isUrban) {
        this.state.hp = Math.max(15, this.state.hp - 20);
        this.audio.playSfx('hurt');
      }
      this.player.resetAt(this.currentBiome.spawn);
    }

    // Hazards check (puddles in urban prologue only cause a harmless jump splash; natural hazards deal damage)
    for (const h of this.currentBiome.hazards) {
      if (PhysicsEngine.aabb(this.player, h) && this.player.invulnTimer <= 0) {
        if (h.type === 'puddle') {
          this.player.vy = -310;
          this.player.invulnTimer = 0.45;
          this.audio.playSfx('land');
        } else {
          this.state.hp = Math.max(0, this.state.hp - (h.type === 'water' ? 18 : 14));
          this.player.invulnTimer = 1.1;
          this.player.vy = -340;
          this.audio.playSfx('hurt');
          if (this.state.hp <= 0 && this.defeatRespawnTimer <= 0) {
            this.defeatRespawnTimer = 0.9;
          }
        }
      }
    }

    // Collectibles automatic pickup
    for (const c of this.collectibles) {
      c.update(dt);
      if (!c.collected && PhysicsEngine.aabb(this.player, c)) {
        c.collected = true;
        this.state.collectedIds.push(c.id);
        this.state.score += 100;
        this._addItem(c.itemId, 1);
        this._syncMissionState();
        this.player.triggerAction('collect_plant', 0.35, 2);
        this.audio.playSfx('collect');
        SaveSystem.saveSlot(1, this.state);
      }
    }

    // Fauna photography & Botanical field specimen inspection (Lupa / Câmera)
    let promptText = null;
    const useToolPressed = this.input.consumePress(['KeyF']);
    const interactPressed = this.input.consumePress(['KeyE']);
    let toolUsedOnTarget = false;

    for (const spec of (this.currentBiome.specimens || [])) {
      const dist = Math.hypot(spec.x - this.player.x, spec.y - this.player.y);
      if (dist < 110) {
        const discovered = this.state.discoveredSpecies.includes(spec.speciesId);
        if (!discovered) {
          promptText = `Pressione [F] (Lupa) ou [E] para catalogar: ${spec.label}`;
        }
        if (useToolPressed || interactPressed) {
          toolUsedOnTarget = true;
          this.state.activeToolSlot = 3;
          this.player.triggerAction('collect_plant', 0.45, 1);
          if (!discovered) {
            this.state.discoveredSpecies.push(spec.speciesId);
            this.state.score += 150;
            this.audio.playSfx('discovery');
            SaveSystem.saveSlot(1, this.state);
          } else {
            this.audio.playSfx('collect');
          }
        }
      }
    }

    for (const f of this.fauna) {
      f.update(dt);
      const dist = Math.hypot(f.x - this.player.x, f.y - this.player.y);
      if (dist < 135) {
        if (!this.state.discoveredSpecies.includes(f.speciesId)) {
          promptText = 'Pressione [F] ou [E] para fotografar espécie com a Câmera';
        }
        if (useToolPressed || interactPressed) {
          toolUsedOnTarget = true;
          this.state.activeToolSlot = 4;
          this.player.triggerAction('use_equipment', 0.42, 2);
          this.audio.playSfx('camera');
          if (!this.state.discoveredSpecies.includes(f.speciesId)) {
            this.state.discoveredSpecies.push(f.speciesId);
            this.state.score += 180;
            this.audio.playSfx('discovery');
            SaveSystem.saveSlot(1, this.state);
          }
        }
      }
    }

    if (useToolPressed && !toolUsedOnTarget) {
      this.state.activeToolSlot = 3;
      this.player.triggerAction('use_equipment', 0.32, 1);
      this.audio.playSfx('camera');
    }

    // NPCs interaction (supports multiple community NPCs in Tancredo - Rocinha & stage guides)
    let nearestNpc = null;
    let nearestDist = 92;
    for (const npc of this._getStageNpcs()) {
      const d = Math.hypot(npc.x - this.player.x, npc.y - this.player.y);
      if (d < nearestDist) {
        nearestDist = d;
        nearestNpc = npc;
      }
    }
    if (nearestNpc) {
      promptText = `Pressione [E] para conversar com ${nearestNpc.name}`;
      if (interactPressed) {
        this._startDialogue(nearestNpc.dialogueId, nearestNpc);
      }
    }

    // Lab / UEPB Check-in Station interaction
    const lab = this.currentBiome.labStation;
    if (lab && Math.hypot(lab.x - this.player.x, lab.y - this.player.y) < 95) {
      const done = this.state.completedQuizzes.includes(lab.quizId);
      promptText = done
        ? (this.currentBiome.isUrban ? 'Check-in UEPB concluído ✅' : 'Estação de Análise concluída ✅')
        : (this.currentBiome.isUrban
            ? 'Pressione [E] para realizar o Check-in Científico UEPB'
            : 'Pressione [E] para analisar amostras no Laboratório de Campo');
      if (interactPressed && !done) {
        const quiz = LAB_QUIZZES[lab.quizId];
        if (quiz) {
          this.player.triggerAction('read_journal', 0.5, 1);
          this.hud.openLabQuiz(quiz, (ok) => {
            if (ok && !this.state.completedQuizzes.includes(lab.quizId)) {
              this.state.completedQuizzes.push(lab.quizId);
              this.state.score += 300;
              this._addItem('field_report', 1);
              this._syncMissionState();
              this.audio.playSfx('discovery');
              SaveSystem.saveSlot(1, this.state);
            }
          });
        }
      }
    }

    // Stage Exit / Expedition Departure Portal
    const exit = this.currentBiome.exit;
    if (exit && Math.hypot(exit.x - this.player.x, exit.y - this.player.y) < 96) {
      const ready = this._isStageMissionComplete();
      promptText = ready
        ? (this.currentBiome.isUrban
            ? 'Pressione [E] para embarcar rumo à Mata Atlântica (Fase 1)!'
            : 'Pressione [E] para concluir o bioma e avançar!')
        : (this.currentBiome.isUrban
            ? 'Reúna 3 itens da expedição e faça o Check-in UEPB para embarcar'
            : 'Complete as coletas e o Laboratório de Campo para avançar');
      if (interactPressed && ready) {
        this._completeCurrentStage();
      }
    }

    this.hud.setPrompt(promptText);

    // Smooth camera follow
    const targetCam = Math.max(0, Math.min(this.currentBiome.width - this.canvas.width, this.player.x - this.canvas.width * 0.36));
    this.camX += (targetCam - this.camX) * Math.min(1, dt * 8);

    this.hud.update(
      this.state,
      this.currentBiome,
      MISSIONS_DATA[this.currentBiome.id],
      this._getCollectedCountInStage(),
      this.player.expression
    );

    this.input.endFrame();
  }

  _completeCurrentStage() {
    const id = this.currentBiome.id;
    if (!this.state.completedStages.includes(id)) {
      this.state.completedStages.push(id);
      this.state.score += MISSIONS_DATA[id]?.rewardScore || 500;
    }
    this._syncMissionState();
    this.audio.playSfx('victory');
    this.player.triggerAction('celebrate', 0.9, 6);

    const maxStageId = BIOMES_DATA[BIOMES_DATA.length - 1].id;
    if (id < maxStageId) {
      const nextId = id + 1;
      if (!this.state.unlockedStages.includes(nextId)) {
        this.state.unlockedStages.push(nextId);
        this.state.unlockedStages.sort((a, b) => a - b);
      }
      SaveSystem.saveSlot(1, this.state);
      this.loadStage(nextId, true);
    } else {
      SaveSystem.saveSlot(1, this.state);
      this.mode = 'victory_campaign';
      this.hud.setGameplayVisible(false);
    }
  }

  render() {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;

    if (this.mode === 'title') {
      this._renderTitleScreen(ctx, W, H);
      return;
    }

    if (this.mode === 'victory_campaign') {
      this._renderVictoryScreen(ctx, W, H);
      return;
    }

    this.renderer.drawBackground(ctx, this.currentBiome, this.camX, this.time, W, H);

    const labDone = this.state.completedQuizzes.includes(this.currentBiome.labStation.quizId);
    const missionReady = this._isStageMissionComplete();
    this.renderer.drawWorld(ctx, this.currentBiome, this.assets.images.tileset, this.camX, this.time, labDone, missionReady);

    for (const spec of (this.currentBiome.specimens || [])) {
      const disc = this.state.discoveredSpecies.includes(spec.speciesId);
      this.renderer.drawSpecimen(ctx, spec, this.assets.images.tileset, this.currentBiome.tileRow, this.camX, this.time, disc);
    }

    for (const npc of this._getStageNpcs()) {
      const talked = this.state.talkedNpcs.includes(npc.id);
      this.renderer.drawNPC(ctx, npc, this.assets.images.npcs, this.camX, this.time, talked);
    }

    for (const c of this.collectibles) {
      c.draw(ctx, this.assets.images.items, this.camX);
    }

    for (const f of this.fauna) {
      const disc = this.state.discoveredSpecies.includes(f.speciesId);
      f.draw(ctx, this.assets.images.fauna, this.camX, disc);
    }

    this.player.draw(ctx, this.assets.images.sarawany, this.camX);
  }

  _renderTitleScreen(ctx, W, H) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#160f29');
    grad.addColorStop(0.65, '#241a42');
    grad.addColorStop(1, '#1d3b32');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Decorative botanical frame
    ctx.strokeStyle = '#8e5ce6';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    // Portrait on left
    const portrait = this.assets.images.portrait;
    if (portrait) {
      const ph = 420;
      const pw = Math.round((portrait.width / portrait.height) * ph);
      const bob = Math.sin(this.time * 2.2) * 5;
      ctx.drawImage(portrait, 95, 85 + bob, pw, ph);
    }

    // Logo on right
    const logo = this.assets.images.logo;
    if (logo) {
      ctx.drawImage(logo, 340, 72, 460, Math.round((logo.height / logo.width) * 460));
    }

    ctx.fillStyle = '#c8a6ff';
    ctx.font = '14px monospace';
    ctx.fillText(`De Tancredo - Rocinha aos 8 Biomas • ${SPECIES_DATA.length} Espécies • Biologia na Prática`, 318, 295);

    const hasSave = Boolean(SaveSystem.loadSlot(1));

    // Button 1: Nova Expedição
    ctx.fillStyle = '#2b7a45';
    ctx.fillRect(330, 355, 300, 50);
    ctx.strokeStyle = '#52d67a';
    ctx.lineWidth = 3;
    ctx.strokeRect(330, 355, 300, 50);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 17px monospace';
    ctx.fillText('▶ NOVA EXPEDIÇÃO', 392, 386);

    // Button 2: Continuar
    ctx.fillStyle = hasSave ? '#352459' : '#211836';
    ctx.fillRect(330, 418, 300, 50);
    ctx.strokeStyle = hasSave ? '#a76bff' : '#554478';
    ctx.lineWidth = 3;
    ctx.strokeRect(330, 418, 300, 50);
    ctx.fillStyle = hasSave ? '#f4efff' : '#8577a6';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(hasSave ? '📂 CONTINUAR (SLOT 1)' : '📂 SEM SAVE NO SLOT 1', 376, 449);

    ctx.fillStyle = '#9be8b0';
    ctx.font = '12px monospace';
    ctx.fillText('Controles: [A/D] Mover • [ESPAÇO] Pular • [E] Agir • [F] Lupa/Câmera • [J] Diário • Touch Android', 268, 502);
  }

  _renderVictoryScreen(ctx, W, H) {
    ctx.fillStyle = '#140e24';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#52d67a';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    const portrait = this.assets.images.portrait;
    if (portrait) {
      ctx.drawImage(portrait, 110, 90, 175, 380);
    }

    ctx.fillStyle = '#52d67a';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('EXPEDIÇÃO CIENTÍFICA CONCLUÍDA!', 320, 140);

    ctx.fillStyle = '#f4efff';
    ctx.font = '17px sans-serif';
    ctx.fillText('Sarawany completou o levantamento de Tancredo - Rocinha aos 8 biomas!', 320, 195);
    ctx.fillText(`Pontuação Final de Pesquisa: ${this.state.score} pts`, 320, 240);
    ctx.fillText(`Espécies Catalogadas no Diário: ${this.state.discoveredSpecies.length} / ${SPECIES_DATA.length}`, 320, 275);

    ctx.fillStyle = '#ffd45e';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('Clique ou pressione [ENTER] para voltar ao menu inicial', 320, 360);
  }
}
