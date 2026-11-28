export function createKeyboardMouseInput(canvas, win = globalThis.window) {
  const held = new Set();
  const pressed = new Set();
  const ptr = { sx: 512, sy: 320, wx: 512, wy: 320, clicked: false };
  const MAP = {
    KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
    Space: 'jump', ShiftLeft: 'sprint', ShiftRight: 'sprint', KeyE: 'hide', Digit1: 'choice1', Numpad1: 'choice1',
    Digit2: 'choice2', Numpad2: 'choice2', KeyM: 'mute', KeyR: 'restart', Enter: 'confirm', Escape: 'pause', KeyP: 'pause',
  };

  const onKD = (e) => {
    const a = MAP[e.code];
    if (!a) return;
    if (a === 'up' || a === 'down' || a === 'left' || a === 'right' || a === 'jump') e.preventDefault();
    if (!held.has(a)) pressed.add(a);
    held.add(a);
  };
  const onKU = (e) => { const a = MAP[e.code]; if (a) held.delete(a); };
  const syncPtr = (cx, cy) => {
    const r = canvas?.getBoundingClientRect?.();
    if (!r?.width || !r?.height) return;
    ptr.sx = Math.max(0, Math.min(1024, ((cx - r.left) / r.width) * 1024));
    ptr.sy = Math.max(0, Math.min(640, ((cy - r.top) / r.height) * 640));
  };
  const onMM = (e) => syncPtr(e.clientX, e.clientY);
  const onMD = (e) => { if (e.button === 0) { syncPtr(e.clientX, e.clientY); ptr.clicked = true; } };
  const onBlur = () => { held.clear(); pressed.clear(); };

  if (win?.addEventListener) { win.addEventListener('keydown', onKD, { passive: false }); win.addEventListener('keyup', onKU); win.addEventListener('blur', onBlur); }
  if (canvas?.addEventListener) { canvas.addEventListener('mousemove', onMM); canvas.addEventListener('mousedown', onMD); }

  return {
    consumeFrame(camX = 0) {
      let mx = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0);
      let my = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0);
      if (mx && my) { mx *= Math.SQRT1_2; my *= Math.SQRT1_2; }
      ptr.wx = ptr.sx + camX; ptr.wy = ptr.sy;
      const snap = {
        moveX: mx, moveY: my, sprint: held.has('sprint'), jumpHeld: held.has('jump'),
        jumpPressed: pressed.has('jump'), hidePressed: pressed.has('hide'), throwPressed: ptr.clicked,
        choice1Pressed: pressed.has('choice1'), choice2Pressed: pressed.has('choice2'), mutePressed: pressed.has('mute'),
        restartPressed: pressed.has('restart'), confirmPressed: pressed.has('confirm'), pausePressed: pressed.has('pause'),
        aimX: ptr.wx, aimY: ptr.wy, screenAimX: ptr.sx, screenAimY: ptr.sy,
      };
      pressed.clear(); ptr.clicked = false;
      return snap;
    },
    destroy() {
      if (win?.removeEventListener) { win.removeEventListener('keydown', onKD); win.removeEventListener('keyup', onKU); win.removeEventListener('blur', onBlur); }
      if (canvas?.removeEventListener) { canvas.removeEventListener('mousemove', onMM); canvas.removeEventListener('mousedown', onMD); }
    },
  };
}
