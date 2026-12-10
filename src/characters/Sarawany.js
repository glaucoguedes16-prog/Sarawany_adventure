export class Sarawany {
  constructor(animMeta) {
    this.animMeta = animMeta;
    this.w = 34;
    this.h = 68;
    this.x = 96;
    this.y = 400;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.grounded = false;
    this.justLanded = false;
    this.fellOut = false;

    this.coyoteTimer = 0;
    this.jumpBuffer = 0;
    this.invulnTimer = 0;
    this.actionLockTimer = 0;
    this.cameraFlashTimer = 0;

    this.state = 'idle';
    this.frameIndex = 0;
    this.frameTimer = 0;
    this.expression = 0; // 0: neutra, 1: focada, 2: feliz, 3: surpresa, 4: cansada
  }

  resetAt(spawn) {
    this.x = spawn.x;
    this.y = spawn.y;
    this.vx = 0;
    this.vy = 0;
    this.grounded = false;
    this.fellOut = false;
    this.actionLockTimer = 0;
    this.setState('idle');
  }

  setState(newState) {
    if (this.state === newState) return;
    this.state = newState;
    this.frameIndex = 0;
    this.frameTimer = 0;
  }

  triggerAction(animState, duration = 0.45, expr = 1) {
    this.setState(animState);
    this.actionLockTimer = duration;
    this.expression = expr;
    if (animState === 'use_equipment') {
      this.cameraFlashTimer = 0.22;
    }
  }

  update(dt, input, audio, gameState) {
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.cameraFlashTimer > 0) this.cameraFlashTimer = Math.max(0, this.cameraFlashTimer - dt);

    if (this.grounded) this.coyoteTimer = 0.11;
    else this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);

    if (input.consumePress(['Space', 'ArrowUp', 'KeyW'])) {
      this.jumpBuffer = 0.12;
    } else {
      this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    }

    if (this.actionLockTimer > 0) {
      this.actionLockTimer = Math.max(0, this.actionLockTimer - dt);
      this.vx *= 0.78;
      this._advanceAnimation(dt);
      return;
    }

    // Horizontal movement
    const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const sprinting = input.runHeld && gameState.en > 5 && dir !== 0;
    const targetSpeed = dir * (sprinting ? 295 : 205);
    this.vx += (targetSpeed - this.vx) * Math.min(1, dt * 16);

    if (dir !== 0) {
      this.facing = dir;
    }

    if (sprinting) {
      gameState.en = Math.max(0, gameState.en - dt * 10);
    } else {
      gameState.en = Math.min(gameState.maxEn, gameState.en + dt * 5);
    }

    // Jump execution
    if (this.jumpBuffer > 0 && this.coyoteTimer > 0) {
      this.vy = -575;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBuffer = 0;
      this.setState('jump');
      audio.playSfx('jump');
    }

    // State resolution
    if (gameState.hp <= 0) {
      this.setState('defeat');
      this.expression = 4;
    } else if (this.invulnTimer > 0.7) {
      this.setState('hurt');
      this.expression = 4;
    } else if (!this.grounded) {
      this.setState(this.vy < 0 ? 'jump' : 'fall');
    } else if (this.justLanded) {
      this.setState('land');
      audio.playSfx('land');
    } else if (Math.abs(this.vx) > 225) {
      this.setState('run');
      this.expression = 1;
    } else if (Math.abs(this.vx) > 25) {
      this.setState('walk');
      this.expression = 0;
    } else {
      this.setState('idle');
      this.expression = gameState.hp < 35 ? 4 : 0;
    }

    this._advanceAnimation(dt);
  }

  _advanceAnimation(dt) {
    const info = this.animMeta.animations[this.state] || { row: 0, frames: 1, fps: 6, loop: true };
    this.frameTimer += dt;
    const step = 1 / (info.fps || 6);
    if (this.frameTimer >= step) {
      this.frameTimer -= step;
      if (this.frameIndex + 1 < info.frames) {
        this.frameIndex++;
      } else if (info.loop) {
        this.frameIndex = 0;
      }
    }
  }

  draw(ctx, sheetImg, camX) {
    if (!sheetImg) return;
    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 18) % 2 === 0) return;

    const fw = this.animMeta.frameWidth || 64;
    const fh = this.animMeta.frameHeight || 96;
    const info = this.animMeta.animations[this.state] || { row: 0, frames: 1 };
    const sx = (this.frameIndex % info.frames) * fw;
    const sy = info.row * fh;

    const drawW = 64;
    const drawH = 96;
    const dx = Math.round(this.x + this.w / 2 - camX);
    const dy = Math.round(this.y + this.h - drawH + 2);

    ctx.save();
    ctx.translate(dx, dy);
    if (this.facing < 0) {
      ctx.scale(-1, 1);
    }
    ctx.drawImage(sheetImg, sx, sy, fw, fh, -drawW / 2, 0, drawW, drawH);

    // Camera flash effect when photographing species
    if (this.cameraFlashTimer > 0) {
      ctx.fillStyle = `rgba(235, 255, 245, ${this.cameraFlashTimer * 3.2})`;
      ctx.beginPath();
      ctx.arc(24, 34, 42, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
