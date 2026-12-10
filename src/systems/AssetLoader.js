export class AssetLoader {
  constructor() {
    this.images = {};
    this.json = {};
  }

  async loadAll(onProgress) {
    const imageList = [
      ['logo', './assets/ui/logo.png'],
      ['portrait', './assets/characters/sarawany_portrait.png'],
      ['sarawany', './assets/characters/sarawany_spritesheet.png'],
      ['expressions', './assets/characters/sarawany_expressions.png'],
      ['npcPortraits', './assets/characters/npc_portraits.png'],
      ['npcs', './assets/characters/npcs_spritesheet.png'],
      ['fauna', './assets/animals/fauna_spritesheet.png'],
      ['tileset', './assets/environments/tileset_biomes.png'],
      ['items', './assets/objects/items_spritesheet.png']
    ];

    const jsonList = [
      ['sarawanyAnim', './assets/characters/sarawany_animations.json']
    ];

    const total = imageList.length + jsonList.length;
    let loaded = 0;

    const tick = () => {
      loaded++;
      if (onProgress) onProgress(Math.round((loaded / total) * 100));
    };

    await Promise.all([
      ...imageList.map(([key, src]) => this._loadImage(key, src).finally(tick)),
      ...jsonList.map(([key, src]) => this._loadJson(key, src).finally(tick))
    ]);

    return { images: this.images, json: this.json };
  }

  _loadImage(key, src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        this.images[key] = img;
        resolve(img);
      };
      img.onerror = () => {
        const fallback = document.createElement('canvas');
        fallback.width = 64;
        fallback.height = 64;
        this.images[key] = fallback;
        resolve(fallback);
      };
      img.src = src;
    });
  }

  async _loadJson(key, src) {
    try {
      const res = await fetch(src);
      this.json[key] = await res.json();
    } catch {
      this.json[key] = { frameWidth: 64, frameHeight: 96, animations: {} };
    }
  }
}
