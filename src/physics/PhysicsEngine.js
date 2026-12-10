export class PhysicsEngine {
  static aabb(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  static updatePlatforms(platforms, dt) {
    for (const p of platforms) {
      if (p.type === 'moving') {
        if (p.startX === undefined) p.startX = p.x;
        const prevX = p.x;
        p.x += (p.vx || 60) * dt;
        if (p.x > p.startX + (p.range || 100)) {
          p.x = p.startX + (p.range || 100);
          p.vx = -Math.abs(p.vx || 60);
        } else if (p.x < p.startX) {
          p.x = p.startX;
          p.vx = Math.abs(p.vx || 60);
        }
        p.deltaX = p.x - prevX;
      } else {
        p.deltaX = 0;
      }
    }
  }

  static moveEntity(entity, platforms, levelWidth, levelHeight, dt) {
    const GRAVITY = 1380;
    const MAX_FALL = 760;

    if (entity.ridingPlatform) {
      entity.x += entity.ridingPlatform.deltaX || 0;
    }

    entity.vy = Math.min(MAX_FALL, entity.vy + GRAVITY * dt);

    // Horizontal step
    entity.x += entity.vx * dt;
    entity.x = Math.max(8, Math.min(levelWidth - entity.w - 8, entity.x));

    for (const p of platforms) {
      if (p.type === 'ground' && this.aabb(entity, p)) {
        if (entity.vx > 0) entity.x = p.x - entity.w;
        else if (entity.vx < 0) entity.x = p.x + p.w;
        entity.vx = 0;
      }
    }

    // Vertical step
    const prevBottom = entity.y + entity.h;
    entity.y += entity.vy * dt;
    const wasGrounded = entity.grounded;
    entity.grounded = false;
    entity.ridingPlatform = null;

    for (const p of platforms) {
      if (!this.aabb(entity, p)) continue;
      if (p.type === 'ground') {
        if (entity.vy >= 0 && prevBottom <= p.y + 18) {
          entity.y = p.y - entity.h;
          entity.vy = 0;
          entity.grounded = true;
        } else if (entity.vy < 0 && entity.y >= p.y + p.h - 18) {
          entity.y = p.y + p.h;
          entity.vy = 0;
        }
      } else {
        // One-way platform
        if (entity.vy >= 0 && prevBottom <= p.y + 14) {
          entity.y = p.y - entity.h;
          entity.vy = 0;
          entity.grounded = true;
          entity.ridingPlatform = p;
        }
      }
    }

    entity.justLanded = !wasGrounded && entity.grounded;
    if (entity.y > levelHeight + 40) {
      entity.fellOut = true;
    }
  }
}
