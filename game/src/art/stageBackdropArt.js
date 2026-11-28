import { STAGE_THEMES } from './autumnPaletteTokens.js';
const FN = '"Trebuchet MS", sans-serif';
export function drawStageBackdrop(ctx, stage, camX, timeSec, opts = {}) {
  const st = opts.state || 'PLAY';
  if (st === 'TITLE' || st === 'ESCAPED') { drawPosterVista(ctx, st, timeSec); return; }
  const th = STAGE_THEMES[stage.id] || STAGE_THEMES[1]; const wb = 252;
  const sky = ctx.createLinearGradient(0, 0, 0, wb); sky.addColorStop(0, th.skyTop); sky.addColorStop(1, th.skyBot);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1024, wb);
  if (stage.id === 5) drawKitchen(ctx, wb, timeSec);
  else if (stage.id === 2 || stage.id === 3) drawBarnCellar(ctx, stage.id, wb);
  else if (stage.id === 4) drawPantry(ctx, camX, wb);
  else drawFarmyard(ctx, camX, wb);

  ln(ctx, 0, wb, 1024, wb, '#23140D', 3.5);
  ctx.fillStyle = th.floorA; ctx.fillRect(0, wb, 1024, 640 - wb);
  const tw = 96; const tOff = -(camX) % (tw * 2);
  for (let row = 0; row < 5; row += 1) {
    const py = wb + row * 78;
    for (let px = tOff - tw * 2; px < 1180; px += tw) {
      const alt = ((Math.round((px - tOff) / tw) + row) % 2) === 0;
      if (stage.id === 5) { ctx.fillStyle = alt ? '#F7EEDB' : (row % 2 === 0 ? '#E3A48B' : '#BCC6AA'); ctx.fillRect(px, py, tw, 78); }
      else if (alt) { ctx.fillStyle = th.floorB; ctx.fillRect(px, py, tw, 78); }
      ctx.strokeStyle = 'rgba(35,20,13,0.14)'; ctx.lineWidth = 2; ctx.strokeRect(px, py, tw, 78);
    }
  }
  if (stage.id === 5) {
    box(ctx, 48, 256, 128, 22, '#6B3E26'); box(ctx, 762, 238, 114, 34, '#F7EEDB');
    ctx.fillStyle = '#B8292F';
    for (let gx = 766; gx < 872; gx += 18) ctx.fillRect(gx, 240, 9, 14);
    for (let gx = 775; gx < 872; gx += 18) ctx.fillRect(gx, 256, 9, 14);
  }
  if (th.twilight > 0) { ctx.fillStyle = `rgba(35,20,13,${th.twilight})`; ctx.fillRect(0, 0, 1024, 640); }
  if (opts.lastSeen) drawLastSeen(ctx, opts.lastSeen.x - camX, opts.lastSeen.y);
  if (stage.freedomGateX) { const gx = stage.freedomGateX - camX; if (gx > -120 && gx < 1140) drawFreedomDoor(ctx, gx); }
  ctx.save();
  for (let i = 0; i < 6; i += 1) {
    const lx = ((i * 193 - camX * 0.4 + timeSec * 36) % 1060 + 1060) % 1060 - 20;
    const ly = 96 + Math.sin(timeSec * 1.8 + i) * 28 + (i % 3) * 140;
    ctx.fillStyle = i % 2 === 0 ? '#D95D24' : '#B8292F';
    ctx.beginPath(); ctx.ellipse(lx, ly, 6, 3.2, timeSec + i, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawPosterVista(ctx, st, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, st === 'ESCAPED' ? '#FFE29A' : '#F9D898'); sky.addColorStop(1, '#F3A95D');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1024, 640); ctx.save();
  const sx = st === 'ESCAPED' ? 512 : 660; const sy = st === 'ESCAPED' ? 210 : 185;
  for (let i = 0; i < 12; i += 1) {
    const a = -Math.PI + i * 0.28 + Math.sin(t) * 0.01;
    tri(ctx, sx, sy, sx + Math.cos(a) * 900, sy + Math.sin(a) * 600, sx + Math.cos(a + 0.14) * 900, sy + Math.sin(a + 0.14) * 600, 'rgba(255,244,210,0.42)', 0);
  }
  dot(ctx, sx, sy, 62, '#FFD87A', 0);
  for (let px = -20; px < 1060; px += 52) tri(ctx, px, 315, px + 26, 239 - (px * 7 % 48), px + 52, 315, '#3B583A', 0);
  ctx.fillStyle = '#4A6B49'; ctx.beginPath(); ctx.moveTo(0, 325);
  ctx.quadraticCurveTo(320, 275, 680, 315); ctx.quadraticCurveTo(880, 338, 1024, 295); ctx.lineTo(1024, 640); ctx.lineTo(0, 640); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#C9965B'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(470, 640); ctx.quadraticCurveTo(560, 460, 745, 340); ctx.lineTo(790, 340); ctx.quadraticCurveTo(720, 480, 710, 640); ctx.closePath(); ctx.fill(); ctx.stroke();

  const hx = st === 'ESCAPED' ? 68 : 710; const hy = st === 'ESCAPED' ? 196 : 210;
  box(ctx, hx + 114, hy - 10, 18, 36, '#8A4230');
  [0, 1, 2].forEach((i) => dot(ctx, hx + 124 + i * 10, hy - 20 - i * 13, 8 + i * 3, 'rgba(247,238,219,0.75)', 0));
  box(ctx, hx, hy + 46, 152, 92, '#F7EEDB');
  tri(ctx, hx - 14, hy + 48, hx + 76, hy, hx + 166, hy + 48, '#B8292F', 1);
  box(ctx, hx + 54, hy + 78, 42, 60, '#23140D');
  [hx + 16, hx + 110].forEach((wx) => { box(ctx, wx, hy + 72, 26, 26, '#FFD87A'); ln(ctx, wx + 13, hy + 72, wx + 13, hy + 98, '#23140D', 2.5); ln(ctx, wx, hy + 85, wx + 26, hy + 85, '#23140D', 2.5); });
  dot(ctx, hx + 28, hy + 132, 16, '#D95D24', 2.6); dot(ctx, hx + 138, hy + 134, 14, '#D95D24', 2.6);
  ctx.restore();
}

function drawKitchen(ctx, wb, t) {
  ctx.fillStyle = '#F3DFBE'; ctx.fillRect(0, 56, 1024, wb - 56); ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  box(ctx, 0, 198, 1024, 54, '#DFC092'); box(ctx, 0, 46, 1024, 16, '#6B3E26');
  const bc = ['#D95D24', '#B8292F', '#FFD87A', '#4A6B49'];
  for (let bx = 24; bx < 1000; bx += 42) tri(ctx, bx, 62, bx + 18, 86, bx + 36, 62, bc[Math.floor(bx / 42) % 4], 1);
  box(ctx, 26, 86, 188, 108, '#F9DB9E'); dot(ctx, 96, 146, 26, '#D95D24', 0); dot(ctx, 146, 134, 24, '#B8292F', 0);
  ln(ctx, 120, 86, 120, 194, '#23140D', 3); ln(ctx, 26, 140, 214, 140, '#23140D', 3); box(ctx, 20, 192, 200, 11, '#8F5A36');
  [22, 184].forEach((cx) => {
    box(ctx, cx, 84, 30, 108, '#F7EEDB'); ctx.fillStyle = '#B8292F';
    for (let gy = 86; gy < 190; gy += 16) ctx.fillRect(cx + ((gy / 16) % 2) * 14, gy, 15, 14);
  });
  rbox(ctx, 270, 96, 184, wb - 96, [54, 54, 0, 0], '#A84730');
  rbox(ctx, 314, 134, 96, wb - 134, [34, 34, 0, 0], '#FF7A1A');
  ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.ellipse(362, 232, 34, 18, 0, Math.PI, 0); ctx.fill();
  for (let px = 492; px <= 548; px += 52) { ln(ctx, px, 62, px, 98, '#23140D', 3); dot(ctx, px, 114, 15, '#C96E36', 2.8); }
  box(ctx, 472, 126, 140, 66, '#2E4332');
  ctx.font = `900 10.5px ${FN}`; ctx.textAlign = 'center'; ctx.fillStyle = '#F7EEDB';
  ctx.fillText('HARVEST NOV 28', 542, 145); ctx.fillText('ROAST BRAMBLE?', 542, 162);
  ctx.fillStyle = '#FFD87A'; ctx.fillText('NO WAY!', 542, 179);
  box(ctx, 644, 174, 168, 78, '#8F5A36'); box(ctx, 664, 144, 24, 30, '#B8292F');
  ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.ellipse(754, 170, 32, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.beginPath(); ctx.moveTo(744, 154); ctx.quadraticCurveTo(750 + Math.sin(t * 5) * 4, 140, 744, 128); ctx.stroke();
  ctx.strokeStyle = '#23140D'; rbox(ctx, 434, 229, 316, 21, 5, '#FFD87A');
  ctx.fillStyle = '#23140D'; ctx.fillText('NEXT: OVEN BLAST -> TRIPLE KNIFE SWEEP', 592, 243);
}

function drawBarnCellar(ctx, id, wb) {
  ctx.fillStyle = id === 2 ? '#8A5430' : '#71442D'; ctx.fillRect(0, 62, 1024, wb - 62);
  for (let py = 82; py < wb; py += 24) ln(ctx, 0, py, 1024, py, 'rgba(35,20,13,0.35)', 2);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3; box(ctx, 424, 82, 168, 92, '#F7C86E');
  ln(ctx, 424, 82, 592, 174, '#23140D', 3); ln(ctx, 592, 82, 424, 174, '#23140D', 3); ln(ctx, 508, 82, 508, 174, '#23140D', 3);
  for (let rx = 34; rx < 820; rx += 224) {
    box(ctx, rx, 62, 22, wb - 62, '#5B341E'); rbox(ctx, rx + 42, 176, 86, 74, 8, '#E5B24A');
    ln(ctx, rx + 62, 176, rx + 62, 250, '#B8292F', 2.5); ln(ctx, rx + 106, 176, rx + 106, 250, '#B8292F', 2.5);
    ln(ctx, rx + 158, 62, rx + 158, 108, '#23140D', 2.5); dot(ctx, rx + 158, 120, 18, 'rgba(255,216,122,0.3)', 0); dot(ctx, rx + 158, 120, 11, '#FFD87A', 2.8);
  }
  rbox(ctx, 844, 106, 118, wb - 106, [44, 44, 0, 0], '#FFD87A');
  ctx.fillStyle = '#23140D'; ctx.font = `900 12px ${FN}`; ctx.textAlign = 'center'; ctx.fillText('EXIT: BARN DOOR', 903, 152);
}

function drawPantry(ctx, camX, wb) {
  ctx.fillStyle = '#EED6B0'; ctx.fillRect(0, 80, 1024, wb - 80); ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  for (let x = -(camX * 0.5) % 240 - 240; x < 1200; x += 240) {
    box(ctx, x + 20, 136, 190, 10, '#6B3E26'); box(ctx, x + 20, 192, 190, 10, '#6B3E26');
    box(ctx, x + 36, 108, 22, 28, '#B8292F'); box(ctx, x + 84, 106, 24, 30, '#4A6B49'); box(ctx, x + 136, 162, 26, 30, '#FFD87A');
  }
}

function drawFarmyard(ctx, camX, wb) {
  ctx.save();
  for (let i = 0; i < 7; i += 1) {
    const a = -2.8 + i * 0.42;
    tri(ctx, 760, 120, 760 + Math.cos(a) * 520, 120 + Math.sin(a) * 280, 760 + Math.cos(a + 0.16) * 520, 120 + Math.sin(a + 0.16) * 280, 'rgba(255,216,122,0.35)', 0);
  }
  ctx.fillStyle = '#4A6B49'; ctx.beginPath(); ctx.moveTo(0, wb);
  for (let hx = 0; hx <= 1024; hx += 64) ctx.lineTo(hx, 186 + Math.sin((hx + camX * 0.12) * 0.01) * 18);
  ctx.lineTo(1024, wb); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  for (let x = -(camX * 0.48) % 300 - 300; x < 1260; x += 300) {
    ctx.fillStyle = '#B8292F'; ctx.beginPath(); ctx.moveTo(x + 18, 152); ctx.lineTo(x + 70, 104); ctx.lineTo(x + 122, 152); ctx.lineTo(x + 122, wb); ctx.lineTo(x + 18, wb); ctx.closePath(); ctx.fill(); ctx.stroke();
    dot(ctx, x + 182, 148, 34, '#D95D24', 3);
    ctx.fillStyle = '#6B3E26'; ctx.fillRect(x + 177, 180, 10, 72); ctx.fillRect(x + 132, 206, 150, 8);
    ctx.fillStyle = '#D95D24'; ctx.beginPath(); ctx.ellipse(x + 236, 236, 18, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
}

function drawLastSeen(ctx, lx, ly) {
  ctx.save(); ctx.translate(lx, ly - 16);
  ctx.strokeStyle = '#FFD87A'; ctx.fillStyle = 'rgba(255,216,122,0.22)'; ctx.lineWidth = 2.4; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.ellipse(-18, -8, 12, 16, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 18, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(14, -14, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -16); ctx.lineTo(31, -13); ctx.lineTo(22, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.setLineDash([]); ctx.fillStyle = '#FFD87A'; ctx.font = `900 11px ${FN}`; ctx.textAlign = 'center'; ctx.fillText('LAST SEEN', 2, -32); ctx.restore();
}

function drawFreedomDoor(ctx, gx) {
  ctx.save();
  const glow = ctx.createLinearGradient(gx - 90, 340, gx + 10, 420); glow.addColorStop(0, 'rgba(255,216,122,0)'); glow.addColorStop(1, 'rgba(255,216,122,0.45)');
  ctx.fillStyle = glow; ctx.fillRect(gx - 90, 260, 100, 260); ctx.strokeStyle = '#23140D'; ctx.lineWidth = 4;
  rbox(ctx, gx - 46, 256, 92, 266, [32, 32, 6, 6], '#FFD87A'); rbox(ctx, gx - 28, 296, 56, 212, [20, 20, 4, 4], '#4A6B49');
  ctx.fillStyle = '#23140D'; ctx.font = `900 10.5px ${FN}`; ctx.textAlign = 'center';
  ctx.fillText('FREEDOM EXIT', gx, 275); ctx.fillText('6m TO GO ->', gx, 289); ctx.restore();
}

function box(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); }
function rbox(ctx, x, y, w, h, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke(); }
function dot(ctx, x, y, r, fill, lw) { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); if (lw) ctx.stroke(); }
function ln(ctx, x1, y1, x2, y2, col, lw) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
function tri(ctx, x1, y1, x2, y2, x3, y3, fill, st) { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill(); if (st) ctx.stroke(); }
