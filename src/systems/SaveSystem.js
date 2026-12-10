const STORAGE_PREFIX = 'sarawany_bio_save_v2_';
const LEGACY_PREFIX = 'sarawany_bio_save_v1_';
const SETTINGS_KEY = 'sarawany_bio_settings_v2';

export class SaveSystem {
  static createDefaultState() {
    return {
      version: '2.0.0',
      updatedAt: new Date().toISOString(),
      currentStage: 0,
      unlockedStages: [0],
      completedStages: [],
      score: 0,
      hp: 100,
      maxHp: 100,
      en: 100,
      maxEn: 100,
      activeToolSlot: 1,
      inventory: [
        { itemId: 'field_journal', qty: 1 },
        { itemId: 'reagent_vial', qty: 3 },
        { itemId: 'hand_lens', qty: 1 },
        { itemId: 'field_camera', qty: 1 },
        { itemId: 'bio_crystal', qty: 2 }
      ],
      missions: {
        0: {
          id: 'm_stage_0',
          stageId: 0,
          status: 'in_progress',
          collectedCount: 0,
          requiredCollectibles: 3,
          quizCompleted: false
        }
      },
      discoveredSpecies: ['felis_silvestris_companion'],
      collectedIds: [],
      completedQuizzes: [],
      talkedNpcs: [],
      playerCheckpoint: null
    };
  }

  static normalizeState(rawState) {
    const def = this.createDefaultState();
    if (!rawState || typeof rawState !== 'object') return def;

    const unlocked = Array.isArray(rawState.unlockedStages) && rawState.unlockedStages.length
      ? Array.from(new Set([0, ...rawState.unlockedStages])).sort((a, b) => a - b)
      : [0];

    const completed = Array.isArray(rawState.completedStages)
      ? Array.from(new Set(rawState.completedStages)).sort((a, b) => a - b)
      : [];

    const currentStage = typeof rawState.currentStage === 'number' && unlocked.includes(rawState.currentStage)
      ? rawState.currentStage
      : unlocked[0];

    const inventory = Array.isArray(rawState.inventory) && rawState.inventory.length
      ? rawState.inventory
          .filter((entry) => entry && entry.itemId && entry.qty > 0)
          .map((entry) => ({ itemId: entry.itemId, qty: Number(entry.qty) }))
      : def.inventory;

    const discoveredSpecies = Array.isArray(rawState.discoveredSpecies)
      ? Array.from(new Set(['felis_silvestris_companion', ...rawState.discoveredSpecies]))
      : def.discoveredSpecies;

    const collectedIds = Array.isArray(rawState.collectedIds)
      ? Array.from(new Set(rawState.collectedIds))
      : [];

    const completedQuizzes = Array.isArray(rawState.completedQuizzes)
      ? Array.from(new Set(rawState.completedQuizzes))
      : [];

    const talkedNpcs = Array.isArray(rawState.talkedNpcs)
      ? Array.from(new Set(rawState.talkedNpcs))
      : [];

    const missions = rawState.missions && typeof rawState.missions === 'object'
      ? JSON.parse(JSON.stringify(rawState.missions))
      : def.missions;

    return {
      ...def,
      ...rawState,
      version: '2.0.0',
      currentStage,
      unlockedStages: unlocked,
      completedStages: completed,
      inventory,
      missions,
      discoveredSpecies,
      collectedIds,
      completedQuizzes,
      talkedNpcs
    };
  }

  static loadSlot(slot = 1) {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${slot}`) || localStorage.getItem(`${LEGACY_PREFIX}${slot}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return this.normalizeState(parsed);
    } catch {
      return null;
    }
  }

  static saveSlot(slot = 1, state) {
    try {
      const normalized = this.normalizeState(state);
      const payload = {
        ...normalized,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(`${STORAGE_PREFIX}${slot}`, JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }

  static deleteSlot(slot = 1) {
    localStorage.removeItem(`${STORAGE_PREFIX}${slot}`);
    localStorage.removeItem(`${LEGACY_PREFIX}${slot}`);
  }

  static listSlots() {
    return [1, 2, 3].map((slot) => ({
      slot,
      data: this.loadSlot(slot)
    }));
  }

  static exportJSON(state) {
    const normalized = this.normalizeState(state);
    const blob = new Blob([JSON.stringify(normalized, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sarawany-save-v2-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  static getSettings() {
    try {
      return {
        muted: false,
        volume: 0.65,
        touchMode: 'auto',
        ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')
      };
    } catch {
      return { muted: false, volume: 0.65, touchMode: 'auto' };
    }
  }

  static saveSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }
}
