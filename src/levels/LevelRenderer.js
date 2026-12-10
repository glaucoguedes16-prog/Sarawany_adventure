export class LevelRenderer {
  constructor() {
    this.particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * 960,
      y: Math.random() * 540,
      r: 1.5 + Math.random() * 2.2,
      speedX: -12 + Math.random() * 24,
      speedY: -18 + Math.random() * 12,
      phase: Math.random() * Math.PI * 2
    }));
  }

  drawBackground(ctx, biome, camX, time, viewW, viewH) {
    if (biome.isUrban) {
      this._drawUrbanBackground(ctx, biome, camX, time, viewW, viewH);
      return;
    }

    // Gradient Sky
    const grad = ctx.createLinearGradient(0, 0, 0, viewH);
    grad.addColorStop(0, biome.skyTop);
    grad.addColorStop(1, biome.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, viewW, viewH);

    // Distant mountains / canopies (Parallax Layer 1)
    ctx.fillStyle = 'rgba(14, 11, 26, 0.42)';
    const p1 = camX * 0.18;
    for (let i = -1; i < 8; i++) {
      const mx = i * 240 - (p1 % 240);
      ctx.beginPath();
      ctx.moveTo(mx, viewH);
      ctx.lineTo(mx + 120, 210 + ((i % 3) * 35));
      ctx.lineTo(mx + 240, viewH);
      ctx.closePath();
      ctx.fill();
    }

    // Midground trees / rock silhouettes (Parallax Layer 2)
    ctx.fillStyle = 'rgba(18, 28, 32, 0.52)';
    const p2 = camX * 0.38;
    for (let i = -1; i < 12; i++) {
      const tx = i * 160 - (p2 % 160);
      ctx.fillRect(tx + 34, 260, 18, 280);
      ctx.beginPath();
      ctx.arc(tx + 43, 250, 44, 0, Math.PI * 2);
      ctx.fill();
    }

    // Atmospheric fog tint
    ctx.fillStyle = biome.fogColor;
    ctx.fillRect(0, 0, viewW, viewH);

    // Ambient biome particles
    for (const pt of this.particles) {
      const px = ((pt.x + time * pt.speedX - camX * 0.5) % viewW + viewW) % viewW;
      const py = ((pt.y + Math.sin(time * 2 + pt.phase) * 14) % viewH + viewH) % viewH;
      if (biome.particleType === 'fireflies') {
        ctx.fillStyle = 'rgba(195, 255, 138, 0.72)';
      } else if (biome.particleType === 'bubbles') {
        ctx.fillStyle = 'rgba(140, 238, 255, 0.55)';
      } else if (biome.particleType === 'dust') {
        ctx.fillStyle = 'rgba(255, 216, 152, 0.48)';
      } else {
        ctx.fillStyle = 'rgba(176, 255, 198, 0.52)';
      }
      ctx.beginPath();
      ctx.arc(px, py, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawUrbanBackground(ctx, biome, camX, time, viewW, viewH) {
    // Warm golden-afternoon sky over Tancredo - Rocinha
    const grad = ctx.createLinearGradient(0, 0, 0, viewH);
    grad.addColorStop(0, '#23173d');
    grad.addColorStop(0.55, '#6e4568');
    grad.addColorStop(1, '#d98a54');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, viewW, viewH);

    // Warm sun glow
    ctx.fillStyle = 'rgba(255, 216, 130, 0.22)';
    ctx.beginPath();
    ctx.arc(760 - camX * 0.04, 135, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 168, 0.65)';
    ctx.beginPath();
    ctx.arc(760 - camX * 0.04, 135, 32, 0, Math.PI * 2);
    ctx.fill();

    // Soft clouds
    ctx.fillStyle = 'rgba(255, 235, 220, 0.16)';
    for (let i = 0; i < 6; i++) {
      const cx = ((i * 220 - camX * 0.08 + time * 5) % (viewW + 180) + (viewW + 180)) % (viewW + 180) - 90;
      const cy = 78 + (i % 3) * 28;
      ctx.fillRect(cx, cy, 88, 16);
      ctx.fillRect(cx + 16, cy - 10, 52, 14);
    }

    // Distant Sertão hills (Parallax Layer 1)
    ctx.fillStyle = 'rgba(42, 26, 56, 0.55)';
    const p1 = camX * 0.16;
    for (let i = -1; i < 7; i++) {
      const hx = i * 280 - (p1 % 280);
      ctx.beginPath();
      ctx.moveTo(hx, viewH);
      ctx.quadraticCurveTo(hx + 140, 230 + (i % 2) * 30, hx + 280, viewH);
      ctx.closePath();
      ctx.fill();
    }

    // Neighborhood Houses & Community Buildings (Parallax Layer 2)
    const housePalettes = [
      { wall: '#8f4742', trim: '#f2c18d', roof: '#4a2525' },
      { wall: '#3e5c6e', trim: '#b8e0f6', roof: '#263742' },
      { wall: '#78528a', trim: '#e6c7ff', roof: '#3c2447' },
      { wall: '#9c6b3b', trim: '#ffe2b0', roof: '#523419' },
      { wall: '#3c6e57', trim: '#b7f5d4', roof: '#213d30' }
    ];
    const p2 = camX * 0.45;
    for (let i = -1; i < 14; i++) {
      const idx = ((i % housePalettes.length) + housePalettes.length) % housePalettes.length;
      const pal = housePalettes[idx];
      const hx = Math.round(i * 190 - (p2 % 190));
      const hh = 115 + (idx % 3) * 24;
      const hy = 496 - hh;

      // Wall
      ctx.fillStyle = pal.wall;
      ctx.fillRect(hx + 12, hy, 146, hh);
      ctx.strokeStyle = 'rgba(15, 10, 24, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(hx + 12, hy, 146, hh);

      // Pitched clay roof
      ctx.fillStyle = pal.roof;
      ctx.beginPath();
      ctx.moveTo(hx + 4, hy);
      ctx.lineTo(hx + 85, hy - 34);
      ctx.lineTo(hx + 166, hy);
      ctx.closePath();
      ctx.fill();

      // Door & windows
      ctx.fillStyle = '#24172b';
      ctx.fillRect(hx + 34, 496 - 54, 26, 54);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(hx + 80, hy + 28, 24, 24);
      ctx.fillRect(hx + 116, hy + 28, 24, 24);
      ctx.fillStyle = 'rgba(255, 224, 140, 0.55)';
      ctx.fillRect(hx + 83, hy + 31, 18, 18);
      ctx.fillRect(hx + 119, hy + 31, 18, 18);
    }

    // Neighborhood Trees & Streetlamps (Midground)
    const p3 = camX * 0.72;
    for (let i = -1; i < 12; i++) {
      const tx = Math.round(i * 230 - (p3 % 230));
      // Tree trunk & leafy crown
      ctx.fillStyle = '#4a3228';
      ctx.fillRect(tx + 150, 396, 14, 100);
      ctx.fillStyle = '#2d6e43';
      ctx.beginPath();
      ctx.arc(tx + 157, 384, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#459c60';
      ctx.beginPath();
      ctx.arc(tx + 145, 376, 22, 0, Math.PI * 2);
      ctx.fill();

      // Streetlamp
      ctx.fillStyle = '#2b2538';
      ctx.fillRect(tx + 24, 360, 5, 136);
      ctx.fillStyle = '#ffd45e';
      ctx.fillRect(tx + 19, 354, 15, 8);
      ctx.fillStyle = 'rgba(255, 212, 94, 0.16)';
      ctx.beginPath();
      ctx.arc(tx + 26, 360, 24, 0, Math.PI * 2);
      ctx.fill();
    }

    // Warm golden dust motes
    ctx.fillStyle = biome.fogColor;
    ctx.fillRect(0, 0, viewW, viewH);
    for (const pt of this.particles) {
      const px = ((pt.x + time * pt.speedX - camX * 0.5) % viewW + viewW) % viewW;
      const py = ((pt.y + Math.sin(time * 2 + pt.phase) * 10) % viewH + viewH) % viewH;
      ctx.fillStyle = 'rgba(255, 224, 165, 0.45)';
      ctx.beginPath();
      ctx.arc(px, py, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawWorld(ctx, biome, tilesetImg, camX, time, labCompleted, missionReady) {
    if (biome.isUrban) {
      this._drawUrbanWorld(ctx, biome, tilesetImg, camX, time, labCompleted, missionReady);
      return;
    }

    const sy = biome.tileRow * 16;

    // Platforms & Ground
    for (const p of biome.platforms) {
      const dx = Math.round(p.x - camX);
      if (dx + p.w < -32 || dx > 992) continue;

      if (p.type === 'ground') {
        for (let tx = 0; tx < p.w; tx += 16) {
          ctx.drawImage(tilesetImg, 0, sy, 16, 16, dx + tx, p.y, 16, 16);
          for (let ty = 16; ty < p.h; ty += 16) {
            ctx.drawImage(tilesetImg, 16, sy, 16, 16, dx + tx, p.y + ty, 16, 16);
          }
          if ((tx / 16) % 5 === 1) {
            ctx.drawImage(tilesetImg, 112, sy, 16, 16, dx + tx, p.y - 16, 16, 16);
          }
        }
      } else {
        const srcCol = p.type === 'moving' ? 48 : 32;
        for (let tx = 0; tx < p.w; tx += 16) {
          ctx.drawImage(tilesetImg, srcCol, sy, 16, 16, dx + tx, p.y, 16, 16);
        }
      }
    }

    // Hazards (Water / Thorns)
    for (const h of biome.hazards) {
      const dx = Math.round(h.x - camX);
      if (dx + h.w < -32 || dx > 992) continue;
      const srcCol = h.type === 'water' ? 96 : 80;
      for (let tx = 0; tx < h.w; tx += 16) {
        for (let ty = 0; ty < h.h; ty += 16) {
          ctx.drawImage(tilesetImg, srcCol, sy, 16, 16, dx + tx, h.y + ty, 16, 16);
        }
      }
    }

    // Lab Analysis Station
    const lx = Math.round(biome.labStation.x - camX);
    const ly = biome.labStation.y;
    ctx.fillStyle = labCompleted ? '#2c6e49' : '#3a2663';
    ctx.fillRect(lx - 24, ly - 32, 80, 80);
    ctx.strokeStyle = labCompleted ? '#52d67a' : '#c8a6ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(lx - 24, ly - 32, 80, 80);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(biome.labStation.label || 'LAB BIO', lx - 16, ly - 14);
    ctx.font = '18px sans-serif';
    ctx.fillText(labCompleted ? '✅' : '🔬', lx + 6, ly + 16);

    // Stage Exit Portal
    const ex = Math.round(biome.exit.x - camX);
    const ey = biome.exit.y;
    const pulse = 6 + Math.sin(time * 5) * 3;
    ctx.save();
    ctx.fillStyle = missionReady ? 'rgba(82, 214, 122, 0.35)' : 'rgba(167, 107, 255, 0.25)';
    ctx.beginPath();
    ctx.ellipse(ex + 20, ey + 24, 24 + pulse * 0.4, 38 + pulse * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = missionReady ? '#52d67a' : '#a76bff';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#f4efff';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(missionReady ? 'AVANÇAR ▶' : 'MISSÃO', ex - 12, ey - 22);
    ctx.restore();
  }

  _drawUrbanWorld(ctx, biome, tilesetImg, camX, time, labCompleted, missionReady) {
    // Community landmarks in Tancredo - Rocinha
    const landmarks = [
      { x: 48, w: 150, title: 'CASA DA SARAWANY', color: '#8e5ce6' },
      { x: 310, w: 165, title: 'HORTA COMUNITÁRIA', color: '#52d67a' },
      { x: 1080, w: 160, title: 'PRAÇA TANCREDO', color: '#ffd45e' },
      { x: 1890, w: 175, title: 'CORREDOR VERDE', color: '#52d67a' }
    ];
    for (const lm of landmarks) {
      const sx = Math.round(lm.x - camX);
      if (sx + lm.w < -40 || sx > 1000) continue;
      ctx.fillStyle = 'rgba(20, 14, 34, 0.86)';
      ctx.fillRect(sx, 344, lm.w, 22);
      ctx.strokeStyle = lm.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(sx, 344, lm.w, 22);
      ctx.fillStyle = lm.color;
      ctx.font = 'bold 10px monospace';
      ctx.fillText(lm.title, sx + 8, 359);
    }

    // Street Sidewalk, Cobblestone & Elevated Wooden Pergolas
    for (const p of biome.platforms) {
      const dx = Math.round(p.x - camX);
      if (dx + p.w < -32 || dx > 992) continue;

      if (p.type === 'ground') {
        // Sidewalk curb + paved cobblestone street + soil base
        ctx.fillStyle = '#5c546e';
        ctx.fillRect(dx, p.y, p.w, 16);
        ctx.fillStyle = '#383147';
        ctx.fillRect(dx, p.y + 16, p.w, p.h - 16);

        for (let tx = 0; tx < p.w; tx += 32) {
          ctx.strokeStyle = '#756b8a';
          ctx.lineWidth = 1;
          ctx.strokeRect(dx + tx, p.y, 32, 16);
          if ((tx / 32) % 3 === 0 && tilesetImg) {
            // Botanical planter tuft along sidewalk
            ctx.drawImage(tilesetImg, 112, 0, 16, 16, dx + tx + 8, p.y - 16, 16, 16);
          }
        }
      } else {
        // Wooden community pergola / rooftop terrace platform
        ctx.fillStyle = '#7c4d2b';
        ctx.fillRect(dx, p.y, p.w, p.h);
        ctx.strokeStyle = '#d99b52';
        ctx.lineWidth = 2;
        ctx.strokeRect(dx, p.y, p.w, p.h);
        for (let tx = 8; tx < p.w; tx += 24) {
          ctx.fillStyle = '#523018';
          ctx.fillRect(dx + tx, p.y + 3, 4, p.h - 6);
        }
      }
    }

    // Gentle Rainwater Puddles (non-lethal, splash effect)
    for (const h of biome.hazards) {
      const dx = Math.round(h.x - camX);
      if (dx + h.w < -32 || dx > 992) continue;
      ctx.fillStyle = 'rgba(72, 174, 214, 0.72)';
      ctx.fillRect(dx, h.y, h.w, h.h);
      ctx.strokeStyle = '#a8ecff';
      ctx.lineWidth = 2;
      const wave = Math.sin(time * 4) * 3;
      ctx.beginPath();
      ctx.moveTo(dx + 6, h.y + 6 + wave);
      ctx.lineTo(dx + h.w - 6, h.y + 6 - wave);
      ctx.stroke();
    }

    // Ponto Científico UEPB (Lab Check-in Kiosk)
    const lx = Math.round(biome.labStation.x - camX);
    const ly = biome.labStation.y;
    ctx.fillStyle = labCompleted ? '#245e41' : '#352259';
    ctx.fillRect(lx - 28, ly - 38, 92, 86);
    ctx.strokeStyle = labCompleted ? '#52d67a' : '#ffd45e';
    ctx.lineWidth = 3;
    ctx.strokeRect(lx - 28, ly - 38, 92, 86);
    ctx.fillStyle = '#ffd45e';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('PONTO UEPB', lx - 16, ly - 18);
    ctx.font = '20px sans-serif';
    ctx.fillText(labCompleted ? '✅' : '🔬', lx + 6, ly + 16);

    // UEPB Expedition Van / Departure Point to Mata Atlântica (Stage 1)
    const ex = Math.round(biome.exit.x - camX);
    const ey = biome.exit.y;
    ctx.save();
    // Expedition bus silhouette
    ctx.fillStyle = missionReady ? '#296e46' : '#34274f';
    ctx.fillRect(ex - 26, ey - 10, 96, 58);
    ctx.strokeStyle = missionReady ? '#52d67a' : '#a76bff';
    ctx.lineWidth = 3;
    ctx.strokeRect(ex - 26, ey - 10, 96, 58);
    // Windows & wheels
    ctx.fillStyle = '#9be8ff';
    ctx.fillRect(ex - 16, ey, 22, 18);
    ctx.fillRect(ex + 12, ey, 22, 18);
    ctx.fillRect(ex + 40, ey, 20, 18);
    ctx.fillStyle = '#14101f';
    ctx.beginPath();
    ctx.arc(ex - 4, ey + 52, 11, 0, Math.PI * 2);
    ctx.arc(ex + 48, ey + 52, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = missionReady ? '#52d67a' : '#ffd45e';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(missionReady ? 'EXPEDIÇÃO UEPB ▶' : 'CHECK-IN UEPB', ex - 28, ey - 20);
    ctx.restore();
  }


  drawSpecimen(ctx, spec, tilesetImg, tileRow, camX, time, isDiscovered = false) {
    const dx = Math.round(spec.x - camX);
    if (dx < -64 || dx > 1024) return;
    const dy = spec.y;

    ctx.save();
    // Subtle botanical highlight aura
    ctx.fillStyle = isDiscovered ? 'rgba(82, 214, 122, 0.16)' : 'rgba(255, 212, 94, 0.22)';
    ctx.beginPath();
    ctx.arc(dx + 16, dy + 16, 18, 0, Math.PI * 2);
    ctx.fill();

    if (tilesetImg) {
      ctx.drawImage(tilesetImg, 112, (tileRow || 0) * 16, 16, 16, dx + 4, dy + 4, 24, 24);
    }

    if (!isDiscovered) {
      const bob = Math.sin(time * 4) * 3;
      ctx.fillStyle = '#ffd45e';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('🔍', dx + 8, dy - 6 + bob);
    } else {
      ctx.fillStyle = '#52d67a';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('✓', dx + 11, dy - 4);
    }
    ctx.restore();
  }

  drawNPC(ctx, npc, npcsSheet, camX, time, hasTalked = false) {
    const dx = Math.round(npc.x - camX);
    if (dx < -64 || dx > 1024) return;
    const dy = npc.y;
    const frame = Math.floor(time * 2.5) % 2;
    ctx.drawImage(npcsSheet, frame * 32, npc.row * 48, 32, 48, dx, dy, 32, 48);

    const badgeW = Math.max(82, npc.name.length * 7 + 16);
    const bx = dx + 16 - Math.round(badgeW / 2);
    ctx.fillStyle = 'rgba(20, 14, 34, 0.88)';
    ctx.fillRect(bx, dy - 24, badgeW, 17);
    ctx.strokeStyle = hasTalked ? '#52d67a' : '#ffd45e';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, dy - 24, badgeW, 17);

    ctx.fillStyle = hasTalked ? '#9be8b0' : '#ffd45e';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(npc.name, bx + 8, dy - 12);

    if (!hasTalked) {
      const bob = Math.sin(time * 4.5) * 3;
      ctx.fillStyle = '#ffd45e';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('💬', dx + 8, dy - 30 + bob);
    }
  }
}
