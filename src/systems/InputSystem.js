export class InputSystem {
  constructor() {
    this.keys = new Set();
    this.justPressed = new Set();
    this.touch = { left: false, right: false, jump: false, interact: false, tool: false };
    this.touchMoveHoldTime = 0;
    this.touchMoveHoldTime = 0;
    this.mouseActiveButton = null;
    this._bindKeyboard();
    this._bindMultiTouch();
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
        e.preventDefault();
      }
      if (!this.keys.has(code)) {
        this.justPressed.add(code);
      }
      this.keys.add(code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.justPressed.clear();
      this._resetAllTouch();
    });
  }

  resetTouch() {
    this._resetAllTouch();
  }

  _resetAllTouch() {
    for (const prop of Object.keys(this.touch)) {
      this.touch[prop] = false;
    }
    this.touchMoveHoldTime = 0;
    this.mouseActiveButton = null;
    const ids = ['touchLeft', 'touchRight', 'touchJump', 'touchInteract', 'touchTool'];
    for (const id of ids) {
      document.getElementById(id)?.classList.remove('pressed');
    }
  }

  _bindMultiTouch() {
    const controlsContainer = document.getElementById('touchControls');
    if (!controlsContainer) return;

    const buttons = [
      { id: 'touchLeft', prop: 'left', triggerCode: null, pad: 14 },
      { id: 'touchRight', prop: 'right', triggerCode: null, pad: 14 },
      { id: 'touchJump', prop: 'jump', triggerCode: 'Space', pad: 16 },
      { id: 'touchInteract', prop: 'interact', triggerCode: 'KeyE', pad: 14 },
      { id: 'touchTool', prop: 'tool', triggerCode: 'KeyF', pad: 14 }
    ];

    const evaluateTouchList = (touchList) => {
      const nextState = { left: false, right: false, jump: false, interact: false, tool: false };

      for (let i = 0; i < touchList.length; i++) {
        const t = touchList[i];
        const tx = t.clientX;
        const ty = t.clientY;

        for (const b of buttons) {
          const el = document.getElementById(b.id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;

          if (
            tx >= rect.left - b.pad &&
            tx <= rect.right + b.pad &&
            ty >= rect.top - b.pad &&
            ty <= rect.bottom + b.pad
          ) {
            nextState[b.prop] = true;
          }
        }
      }

      for (const b of buttons) {
        const wasDown = this.touch[b.prop];
        const isDown = nextState[b.prop];
        if (!wasDown && isDown && b.triggerCode) {
          this.justPressed.add(b.triggerCode);
        }
        this.touch[b.prop] = isDown;
        const el = document.getElementById(b.id);
        if (el) {
          el.classList.toggle('pressed', isDown);
        }
      }
    };

    const onTouchEvent = (ev) => {
      // Only intercept if the touch started inside touchControls or any touch is currently active on controls
      const targetInside = ev.target && ev.target.closest && ev.target.closest('#touchControls');
      const anyActive = Object.values(this.touch).some(Boolean);
      if (targetInside || anyActive) {
        ev.preventDefault();
        evaluateTouchList(ev.touches);
      }
    };

    window.addEventListener('touchstart', onTouchEvent, { passive: false });
    window.addEventListener('touchmove', onTouchEvent, { passive: false });
    window.addEventListener('touchend', onTouchEvent, { passive: false });
    window.addEventListener('touchcancel', (ev) => {
      evaluateTouchList(ev.touches);
    }, { passive: false });

    // Desktop mouse fallback for testing touch buttons with a cursor
    for (const b of buttons) {
      const el = document.getElementById(b.id);
      if (!el) continue;
      el.addEventListener('mousedown', (ev) => {
        ev.preventDefault();
        this.mouseActiveButton = b;
        if (!this.touch[b.prop] && b.triggerCode) {
          this.justPressed.add(b.triggerCode);
        }
        this.touch[b.prop] = true;
        el.classList.add('pressed');
      });
    }

    window.addEventListener('mouseup', () => {
      if (this.mouseActiveButton) {
        const b = this.mouseActiveButton;
        this.touch[b.prop] = false;
        document.getElementById(b.id)?.classList.remove('pressed');
        this.touchMoveHoldTime = 0;
    this.mouseActiveButton = null;
      }
    });
  }

  get left() {
    return this.keys.has('ArrowLeft') || this.keys.has('KeyA') || this.touch.left;
  }

  get right() {
    return this.keys.has('ArrowRight') || this.keys.has('KeyD') || this.touch.right;
  }

  get jumpHeld() {
    return this.keys.has('Space') || this.keys.has('ArrowUp') || this.keys.has('KeyW') || this.touch.jump;
  }

  get runHeld() {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchMoveHoldTime >= 0.45;
  }

  update(dt) {
    if (this.touch.left || this.touch.right) {
      this.touchMoveHoldTime += dt;
    } else {
      this.touchMoveHoldTime = 0;
    }
  }

  consumePress(codes) {
    for (const c of codes) {
      if (this.justPressed.has(c)) {
        this.justPressed.delete(c);
        return true;
      }
    }
    return false;
  }

  endFrame() {
    this.justPressed.clear();
  }
}
