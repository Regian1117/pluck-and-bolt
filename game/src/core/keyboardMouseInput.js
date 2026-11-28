export function createKeyboardMouseInput(canvas, win = globalThis.window) {
  const held = new Set();
  const pressed = new Set();
  const pointer = { screenX: 512, screenY: 320, worldX: 512, worldY: 320, clicked: false };

  const KEY_ALIASES = {
    KeyW: 'up', ArrowUp: 'up',
    KeyS: 'down', ArrowDown: 'down',
    KeyA: 'left', ArrowLeft: 'left',
    KeyD: 'right', ArrowRight: 'right',
    Space: 'jump',
    ShiftLeft: 'sprint', ShiftRight: 'sprint',
    KeyE: 'hide',
    Digit1: 'choice1', Numpad1: 'choice1',
    Digit2: 'choice2', Numpad2: 'choice2',
    KeyM: 'mute',
    KeyR: 'restart',
    Enter: 'confirm',
    Escape: 'pause', KeyP: 'pause',
  };

  function mapEventAction(e) {
    return KEY_ALIASES[e.code] || null;
  }

  function onKeyDown(e) {
    const action = mapEventAction(e);
    if (!action) return;
    if (['up', 'down', 'left', 'right', 'jump'].includes(action)) e.preventDefault();
    if (!held.has(action)) pressed.add(action);
    held.add(action);
  }

  function onKeyUp(e) {
    const action = mapEventAction(e);
    if (action) held.delete(action);
  }

  function updatePointer(clientX, clientY) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.screenX = Math.max(0, Math.min(1024, ((clientX - rect.left) / rect.width) * 1024));
    pointer.screenY = Math.max(0, Math.min(640, ((clientY - rect.top) / rect.height) * 640));
  }

  function onMouseMove(e) {
    updatePointer(e.clientX, e.clientY);
  }

  function onMouseDown(e) {
    if (e.button !== 0) return;
    updatePointer(e.clientX, e.clientY);
    pointer.clicked = true;
  }

  function onBlur() {
    held.clear();
    pressed.clear();
  }

  if (win && win.addEventListener) {
    win.addEventListener('keydown', onKeyDown, { passive: false });
    win.addEventListener('keyup', onKeyUp);
    win.addEventListener('blur', onBlur);
  }
  if (canvas && canvas.addEventListener) {
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mousedown', onMouseDown);
  }

  return {
    consumeFrame(cameraX = 0) {
      let moveX = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0);
      let moveY = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0);
      if (moveX !== 0 && moveY !== 0) {
        const inv = 1 / Math.SQRT2;
        moveX *= inv;
        moveY *= inv;
      }
      pointer.worldX = pointer.screenX + cameraX;
      pointer.worldY = pointer.screenY;

      const snapshot = {
        moveX,
        moveY,
        sprint: held.has('sprint'),
        jumpHeld: held.has('jump'),
        jumpPressed: pressed.has('jump'),
        hidePressed: pressed.has('hide'),
        throwPressed: pointer.clicked,
        choice1Pressed: pressed.has('choice1'),
        choice2Pressed: pressed.has('choice2'),
        mutePressed: pressed.has('mute'),
        restartPressed: pressed.has('restart'),
        confirmPressed: pressed.has('confirm'),
        pausePressed: pressed.has('pause'),
        aimX: pointer.worldX,
        aimY: pointer.worldY,
        screenAimX: pointer.screenX,
        screenAimY: pointer.screenY,
      };
      pressed.clear();
      pointer.clicked = false;
      return snapshot;
    },
    destroy() {
      if (win && win.removeEventListener) {
        win.removeEventListener('keydown', onKeyDown);
        win.removeEventListener('keyup', onKeyUp);
        win.removeEventListener('blur', onBlur);
      }
      if (canvas && canvas.removeEventListener) {
        canvas.removeEventListener('mousemove', onMouseMove);
        canvas.removeEventListener('mousedown', onMouseDown);
      }
    },
  };
}
