import { STAGE_THEMES } from './autumnPaletteTokens.js';
export function drawStageBackdrop(ctx, stage, camX, timeSec, opts = {}) {
  const st = opts.state || 'PLAY';
  if (st === 'TITLE' || st === 'ESCAPED') { drawPosterVista(ctx, st, timeSec); return; }
  const th = STAGE_THEMES[stage.id] || STAGE_THEMES[1];
  const wb = 252;
  const sky = ctx.createLinearGradient(0, 0, 0, wb);
  sky.addColorStop(0, th.skyTop); sky.addColorStop(1, th.skyBot);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1024, wb);

  if (stage.id === 5) drawKitchen(ctx, wb, timeSec);
  else if (stage.id === 2 || stage.id === 3) drawBarnCellar(ctx, stage.id, wb);
  else if (stage.id === 4) drawPantry(ctx, camX, wb);
  else drawFarmyard(ctx, camX, wb);

  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(0, wb); ctx.lineTo(1024, wb); ctx.stroke();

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
    box(ctx, 48, 256, 128, 22, '#6B3E26'); box(ctx, 680, 254, 118, 24, '#F7EEDB');
    ctx.fillStyle = '#B8292F'; for (let gx = 684; gx < 794; gx += 18) ctx.fillRect(gx, 256, 9, 20);
  }
  if (th.twilight > 0) { ctx.fillStyle = `rgba(35,20,13,${th.twilight})`; ctx.fillRect(0, 0, 1024, 640); }
  if (opts.lastSeen) drawLastSeen(ctx, opts.lastSeen.x - camX, opts.lastSeen.y);
  if (stage.freedomGateX) {
    const gx = stage.freedomGateX - camX;
    if (gx > -120 && gx < 1140) drawFreedomDoor(ctx, gx);
  }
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
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1024, 640);
  ctx.save();
  const sx = st === 'ESCAPED' ? 512 : 660; const sy = st === 'ESCAPED' ? 210 : 185;
  ctx.fillStyle = 'rgba(255,244,210,0.42)';
  for (let i = 0; i < 12; i += 1) {
    const a = -Math.PI + i * 0.28 + Math.sin(t) * 0.01;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * 900, sy + Math.sin(a) * 600);
    ctx.lineTo(sx + Math.cos(a + 0.14) * 900, sy + Math.sin(a + 0.14) * 600); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.arc(sx, sy, 62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3B583A';
  for (let px = -20; px < 1060; px += 52) {
    ctx.beginPath(); ctx.moveTo(px, 315); ctx.lineTo(px + 26, 239 - (px * 7 % 48)); ctx.lineTo(px + 52, 315); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#4A6B49'; ctx.beginPath(); ctx.moveTo(0, 325);
  ctx.quadraticCurveTo(320, 275, 680, 315); ctx.quadraticCurveTo(880, 338, 1024, 295); ctx.lineTo(1024, 640); ctx.lineTo(0, 640); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#C9965B'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(470, 640); ctx.quadraticCurveTo(560, 460, 745, 340); ctx.lineTo(790, 340); ctx.quadraticCurveTo(720, 480, 710, 640); ctx.closePath(); ctx.fill(); ctx.stroke();

  const hx = st === 'ESCAPED' ? 68 : 710; const hy = st === 'ESCAPED' ? 196 : 210;
  box(ctx, hx + 114, hy - 10, 18, 36, '#8A4230');
  ctx.fillStyle = 'rgba(247,238,219,0.75)';
  [0, 1, 2].forEach((i) => { ctx.beginPath(); ctx.arc(hx + 124 + i * 10, hy - 20 - i * 13, 8 + i * 3, 0, Math.PI * 2); ctx.fill(); });
  box(ctx, hx, hy + 46, 152, 92, '#F7EEDB');
  ctx.fillStyle = '#B8292F'; ctx.beginPath(); ctx.moveTo(hx - 14, hy + 48); ctx.lineTo(hx + 76, hy); ctx.lineTo(hx + 166, hy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
  box(ctx, hx + 54, hy + 78, 42, 60, '#23140D');
  [hx + 16, hx + 110].forEach((wx) => {
    box(ctx, wx, hy + 72, 26, 26, '#FFD87A');
    ctx.beginPath(); ctx.moveTo(wx + 13, hy + 72); ctx.lineTo(wx + 13, hy + 98); ctx.moveTo(wx, hy + 85); ctx.lineTo(wx + 26, hy + 85); ctx.stroke();
  });
  dot(ctx, hx + 28, hy + 132, 16, '#D95D24', 2.6); dot(ctx, hx + 138, hy + 134, 14, '#D95D24', 2.6);
  ctx.restore();
}

function drawKitchen(ctx, wb, t) {
  ctx.fillStyle = '#F3DFBE'; ctx.fillRect(0, 56, 1024, wb - 56);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  box(ctx, 0, 198, 1024, 54, '#DFC092'); box(ctx, 0, 46, 1024, 16, '#6B3E26');
  const bc = ['#D95D24', '#B8292F', '#FFD87A', '#4A6B49'];
  for (let bx = 24; bx < 1000; bx += 42) {
    ctx.fillStyle = bc[Math.floor(bx / 42) % 4];
    ctx.beginPath(); ctx.moveTo(bx, 62); ctx.lineTo(bx + 18, 86); ctx.lineTo(bx + 36, 62); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  box(ctx, 32, 92, 178, 102, '#F9DB9E');
  dot(ctx, 100, 146, 26, '#D95D24', 0); dot(ctx, 146, 134, 24, '#B8292F', 0);
  ctx.beginPath(); ctx.moveTo(121, 92); ctx.lineTo(121, 194); ctx.moveTo(32, 143); ctx.lineTo(210, 143); ctx.stroke();
  box(ctx, 26, 90, 32, 106, '#B8292F'); box(ctx, 184, 90, 32, 106, '#B8292F');
  rbox(ctx, 274, 96, 186, wb - 96, [54, 54, 0, 0], '#A84730');
  rbox(ctx, 318, 134, 98, wb - 134, [34, 34, 0, 0], '#FF7A1A');
  ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.ellipse(367, 232, 34, 18, 0, Math.PI, 0); ctx.fill();
  for (let px = 492; px <= 548; px += 52) {
    ctx.beginPath(); ctx.moveTo(px, 62); ctx.lineTo(px, 102); ctx.stroke();
    dot(ctx, px, 118, 17, '#C96E36', 3);
  }
  box(ctx, 488, 148, 108, 56, '#2E4332');
  ctx.fillStyle = '#F7EEDB'; ctx.font = '900 12px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('HARVEST', 542, 172); ctx.fillText('NOV 28', 542, 190);
  box(ctx, 646, 174, 168, 78, '#8F5A36'); box(ctx, 664, 144, 24, 30, '#B8292F');
  ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.ellipse(754, 170, 32, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.beginPath(); ctx.moveTo(744, 154); ctx.quadraticCurveTo(750 + Math.sin(t * 5) * 4, 140, 744, 128); ctx.stroke();
  ctx.strokeStyle = '#23140D';
}

function drawBarnCellar(ctx, id, wb) {
  ctx.fillStyle = id === 2 ? '#8A5430' : '#71442D'; ctx.fillRect(0, 62, 1024, wb - 62);
  ctx.strokeStyle = 'rgba(35,20,13,0.35)'; ctx.lineWidth = 2;
  for (let py = 82; py < wb; py += 24) { ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(1024, py); ctx.stroke(); }
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  box(ctx, 424, 82, 168, 92, '#F7C86E');
  ctx.beginPath(); ctx.moveTo(424, 82); ctx.lineTo(592, 174); ctx.moveTo(592, 82); ctx.lineTo(424, 174);
  ctx.moveTo(508, 82); ctx.lineTo(508, 174); ctx.stroke();

  for (let rx = 34; rx < 820; rx += 224) {
    box(ctx, rx, 62, 22, wb - 62, '#5B341E');
    rbox(ctx, rx + 42, 176, 86, 74, 8, '#E5B24A');
    ctx.strokeStyle = '#B8292F'; ctx.beginPath(); ctx.moveTo(rx + 62, 176); ctx.lineTo(rx + 62, 250); ctx.moveTo(rx + 106, 176); ctx.lineTo(rx + 106, 250); ctx.stroke();
    ctx.strokeStyle = '#23140D'; ctx.beginPath(); ctx.moveTo(rx + 158, 62); ctx.lineTo(rx + 158, 108); ctx.stroke();
    dot(ctx, rx + 158, 120, 18, 'rgba(255,216,122,0.3)', 0);
    dot(ctx, rx + 158, 120, 11, '#FFD87A', 2.8);
  }
  rbox(ctx, 844, 106, 118, wb - 106, [44, 44, 0, 0], '#FFD87A');
  ctx.fillStyle = '#23140D'; ctx.font = '900 12px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('EXIT: BARN DOOR', 903, 152);
}

function drawPantry(ctx, camX, wb) {
  ctx.fillStyle = '#EED6B0'; ctx.fillRect(0, 80, 1024, wb - 80);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  const off = -(camX * 0.5) % 240;
  for (let x = off - 240; x < 1200; x += 240) {
    box(ctx, x + 20, 136, 190, 10, '#6B3E26'); box(ctx, x + 20, 192, 190, 10, '#6B3E26');
    box(ctx, x + 36, 108, 22, 28, '#B8292F'); box(ctx, x + 84, 106, 24, 30, '#4A6B49'); box(ctx, x + 136, 162, 26, 30, '#FFD87A');
  }
}

function drawFarmyard(ctx, camX, wb) {
  ctx.save(); ctx.fillStyle = 'rgba(255,216,122,0.35)';
  for (let i = 0; i < 7; i += 1) {
    const a = -2.8 + i * 0.42;
    ctx.beginPath(); ctx.moveTo(760, 120);
    ctx.lineTo(760 + Math.cos(a) * 520, 120 + Math.sin(a) * 280);
    ctx.lineTo(760 + Math.cos(a + 0.16) * 520, 120 + Math.sin(a + 0.16) * 280); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#4A6B49'; ctx.beginPath(); ctx.moveTo(0, wb);
  for (let hx = 0; hx <= 1024; hx += 64) ctx.lineTo(hx, 186 + Math.sin((hx + camX * 0.12) * 0.01) * 18);
  ctx.lineTo(1024, wb); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  const off = -(camX * 0.48) % 300;
  for (let x = off - 300; x < 1260; x += 300) {
    ctx.fillStyle = '#B8292F';
    ctx.beginPath(); ctx.moveTo(x + 18, 152); ctx.lineTo(x + 70, 104); ctx.lineTo(x + 122, 152); ctx.lineTo(x + 122, wb); ctx.lineTo(x + 18, wb); ctx.closePath(); ctx.fill(); ctx.stroke();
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
  ctx.setLineDash([]); ctx.fillStyle = '#FFD87A'; ctx.font = '900 11px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('LAST SEEN', 2, -32); ctx.restore();
}

function drawFreedomDoor(ctx, gx) {
  ctx.save();
  const glow = ctx.createLinearGradient(gx - 90, 340, gx + 10, 420);
  glow.addColorStop(0, 'rgba(255,216,122,0)'); glow.addColorStop(1, 'rgba(255,216,122,0.45)');
  ctx.fillStyle = glow; ctx.fillRect(gx - 90, 260, 100, 260);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 4;
  rbox(ctx, gx - 46, 256, 92, 266, [32, 32, 6, 6], '#FFD87A');
  rbox(ctx, gx - 28, 296, 56, 212, [20, 20, 4, 4], '#4A6B49');
  ctx.fillStyle = '#23140D'; ctx.font = '900 10.5px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('FREEDOM EXIT', gx, 275); ctx.fillText('6m TO GO ->', gx, 289); ctx.restore();
}

function box(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); }
function rbox(ctx, x, y, w, h, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke(); }
function dot(ctx, x, y, r, fill, lw) { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); if (lw) ctx.stroke(); }
