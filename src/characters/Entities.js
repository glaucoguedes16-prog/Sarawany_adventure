import { ITEMS_DATA } from '../data/items.js';
import { SPECIES_DATA } from '../data/species.js';

export class FaunaEntity {
  constructor(cfg) {
    this.id = cfg.id;
    this.speciesId = cfg.speciesId;
    this.row = cfg.row || 0;
    this.startX = cfg.x;
    this.x = cfg.x;
    this.y = cfg.y;
    this.w = 32;
    this.h = 32;
    this.range = cfg.range || 120;
    this.flying = Boolean(cfg.flying);
    this.dir = 1;
    this.speed = cfg.flying ? 56 : 36;
    this.timer = Math.random() * 4;
    this.photographed = false;
  }

  update(dt) {
    this.timer += dt;
    this.x += this.dir * this.speed * dt;
    if (this.x > this.startX + this.range) {
      this.x = this.startX + this.range;
      this.dir = -1;
    } else if (this.x < this.startX) {
      this.x = this.startX;
      this.dir = 1;
    }
  }

  draw(ctx, faunaSheet, camX, isDiscovered) {
    const dx = Math.round(this.x - camX);
    const bob = this.flying ? Math.sin(this.timer * 5) * 6 : 0;
    const dy = Math.round(this.y + bob);
    const frame = Math.floor(this.timer * 5) % 2;

    ctx.save();
    ctx.translate(dx + 16, dy + 16);
    if (this.dir < 0) ctx.scale(-1, 1);
    ctx.drawImage(faunaSheet, frame * 32, this.row * 32, 32, 32, -16, -16, 32, 32);
    ctx.restore();

    if (!isDiscovered) {
      ctx.fillStyle = '#ffd45e';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('📷', dx + 8, dy - 6);
    }
  }
}

export class CollectibleEntity {
  constructor(cfg) {
    this.id = cfg.id;
    this.itemId = cfg.itemId;
    this.x = cfg.x;
    this.y = cfg.y;
    this.w = 28;
    this.h = 28;
    this.collected = false;
    this.timer = Math.random() * 6;
  }

  update(dt) {
    this.timer += dt;
  }

  draw(ctx, itemsSheet, camX) {
    if (this.collected) return;
    const meta = ITEMS_DATA[this.itemId] || { iconIndex: 5 };
    const dx = Math.round(this.x - camX);
    const dy = Math.round(this.y + Math.sin(this.timer * 3.5) * 4);

    // Subtle botanical glow
    ctx.save();
    ctx.fillStyle = 'rgba(130, 245, 168, 0.22)';
    ctx.beginPath();
    ctx.arc(dx + 14, dy + 14, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(itemsSheet, meta.iconIndex * 24, 0, 24, 24, dx + 2, dy + 2, 24, 24);
    ctx.restore();
  }
}

export function getSpeciesMeta(speciesId) {
  return SPECIES_DATA.find((s) => s.id === speciesId) || null;
}
