export function drawFarmerSprite(ctx, f, camX, timeSec, turkey = null, scO = 1) {
  const fx = f.x - camX; const fy = f.y;
  const lx = fx + f.facing * 42 * scO; const ly = fy - 42 * scO;
  const ch = f.mode === 'CHASE' || f.lungeState !== 'IDLE';

  ctx.save(); ctx.translate(lx, ly); ctx.rotate(f.lanternAngle);
  const cone = ctx.createRadialGradient(0, 0, 14, 0, 0, 360 * scO);
  cone.addColorStop(0, ch ? 'rgba(255,146,42,0.42)' : 'rgba(255,216,122,0.44)');
  cone.addColorStop(1, ch ? 'rgba(184,41,47,0.02)' : 'rgba(255,216,122,0.02)');
  ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 360 * scO, -0.48, 0.48); ctx.closePath(); ctx.fill();
  ctx.restore();

  if (ch && turkey && !turkey.hidingIn && scO >= 0.8) {
    ctx.save(); ctx.strokeStyle = '#B8292F'; ctx.lineWidth = 3; ctx.setLineDash([8, 5]);
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(turkey.x - camX, turkey.y - turkey.z - 20); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  }

  ctx.save();
  ctx.fillStyle = 'rgba(35,20,13,0.28)';
  ctx.beginPath(); ctx.ellipse(fx, fy + 27 * scO, 42 * scO, 12 * scO, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(fx, fy - 24 * scO); ctx.scale(f.facing * 1.9 * scO, 1.9 * scO);

  const st = Math.sin(f.stridePhase) * 8;
  drawLeg(ctx, -6, 6, -9 - st, 22, '#3B5C7A', '#5A2D18');
  drawLeg(ctx, 6, 6, 9 + st, 22, '#314D68', '#5A2D18');

  rbox(ctx, -16, -24, 32, 31, 8, '#B8292F', 2.4);
  ctx.fillStyle = '#23140D'; ctx.fillRect(-15, -18, 30, 3);
  rbox(ctx, -14, -12, 28, 21, 5, '#3B5C7A', 2.4);
  ctx.fillStyle = '#F7EEDB'; ctx.fillRect(-9, -9, 18, 16); ctx.strokeRect(-9, -9, 18, 16);
  ctx.fillStyle = '#FFD87A'; ctx.fillRect(-11, -11, 3, 3); ctx.fillRect(8, -11, 3, 3);

  ctx.save(); ctx.translate(10, -14); ctx.rotate(f.lungeState === 'WINDUP' ? -0.15 : 0.08);
  rbox(ctx, -2, -3, 18, 7, 3, '#B8292F', 2);
  rbox(ctx, 13, -5, 9, 12, 2, '#FFD87A', 2.2);
  ctx.fillStyle = '#FFF5D0'; ctx.fillRect(15, -3, 5, 8);
  ctx.restore();

  ell(ctx, 2, -33, 12.5, 12, '#F2C6A0', 2.4);
  ctx.fillStyle = '#6B3E26'; ctx.beginPath(); ctx.arc(2, -26, 10, 0, Math.PI); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5A1A1A'; ctx.beginPath(); ctx.ellipse(9, -28, 3.6, 2.8, 0.1, 0, Math.PI * 2); ctx.fill();
  ell(ctx, 10, -33, 3.4, 2.7, '#D95D24', 1.8);
  ctx.fillStyle = '#F7EEDB'; ctx.beginPath(); ctx.arc(8, -37, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#23140D'; ctx.beginPath(); ctx.arc(9, -37, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(1, -41); ctx.lineTo(11, -38); ctx.stroke();

  ctx.fillStyle = '#FFD87A'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-24, -43); ctx.lineTo(-15, -45); ctx.lineTo(-18, -42); ctx.lineTo(26, -42);
  ctx.lineTo(23, -46); ctx.lineTo(14, -47); ctx.lineTo(-19, -47); ctx.closePath(); ctx.fill(); ctx.stroke();
  rbox(ctx, -11, -56, 24, 12, 4, '#FFD87A', 2.4);
  ctx.fillStyle = '#B8292F'; ctx.fillRect(-11, -48, 24, 4);

  ctx.save(); ctx.translate(9, -18);
  ctx.rotate(f.lungeState === 'WINDUP' ? -0.58 : Math.sin(timeSec * 8) * 0.15);
  rbox(ctx, -3, -3, 19, 7, 3, '#B8292F', 2);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(28, -9); ctx.stroke();
  rbox(ctx, 21, -22, 16, 12, 3, '#DDE3E8', 2.4);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(24, -19); ctx.lineTo(35, -19); ctx.stroke();
  ctx.restore();

  if (f.stunTimer > 0) {
    for (let i = 0; i < 3; i += 1) {
      const a = timeSec * 7 + (i * Math.PI * 2) / 3;
      ell(ctx, Math.cos(a) * 16, -64 + Math.sin(a) * 5, 4, 4, '#FFD87A', 2.2);
    }
  }
  ctx.restore();

  if (scO >= 0.8 && (f.stunTimer > 0 || ch || f.mode === 'SEARCH' || f.mode === 'LURED')) {
    const label = f.stunTimer > 0 ? 'STUNNED!' : f.lungeState === 'WINDUP' ? 'CORNERING!' : f.mode === 'CHASE' ? 'SPOTTED!' : f.mode === 'LURED' ? 'DUH?' : 'SEARCHING ?';
    ctx.save(); ctx.font = '900 14px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(label).width + 18; const ty = fy - 166 * scO;
    rbox(ctx, fx - w / 2, ty, w, 24, 6, f.mode === 'CHASE' ? '#B8292F' : '#FFD87A', 2.6);
    ctx.fillStyle = f.mode === 'CHASE' ? '#F7EEDB' : '#23140D';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, fx, ty + 12);
    ctx.restore();
  }
}

function drawLeg(ctx, hx, hy, fx, fy, cloth, boot) {
  ctx.fillStyle = cloth; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(hx - 4, hy); ctx.lineTo(fx - 3.5, fy); ctx.lineTo(fx + 4.5, fy); ctx.lineTo(hx + 4, hy); ctx.closePath(); ctx.fill(); ctx.stroke();
  rbox(ctx, fx - 5, fy - 2, 13, 6.5, 3, boot, 2.2);
}
function ell(ctx, x, y, rx, ry, fill, lw) { ctx.fillStyle = fill; ctx.strokeStyle = '#23140D'; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
function rbox(ctx, x, y, w, h, r, fill, lw) { ctx.fillStyle = fill; ctx.strokeStyle = '#23140D'; ctx.lineWidth = lw; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke(); }
