export function drawFarmerSprite(ctx, farmer, camX, timeSec, turkey = null, scaleOverride = 1) {
  const fx = farmer.x - camX;
  const fy = farmer.y;
  const lx = fx + farmer.facing * 36 * scaleOverride;
  const ly = fy - 48 * scaleOverride;

  ctx.save();
  ctx.translate(lx, ly); ctx.rotate(farmer.lanternAngle);
  const cone = ctx.createRadialGradient(0, 0, 16, 0, 0, 360 * scaleOverride);
  const chasing = farmer.mode === 'CHASE' || farmer.lungeState !== 'IDLE';
  cone.addColorStop(0, chasing ? 'rgba(255,136,36,0.38)' : 'rgba(255,216,122,0.42)');
  cone.addColorStop(1, chasing ? 'rgba(184,41,47,0.02)' : 'rgba(255,216,122,0.02)');
  ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 360 * scaleOverride, -0.5, 0.5); ctx.closePath(); ctx.fill();
  ctx.restore();

  if (chasing && turkey && !turkey.hidingIn && scaleOverride >= 0.8) {
    ctx.save();
    ctx.strokeStyle = '#B8292F'; ctx.lineWidth = 3; ctx.setLineDash([8, 5]);
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(turkey.x - camX, turkey.y - turkey.z - 20); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  }

  ctx.save();
  ctx.fillStyle = 'rgba(35,20,13,0.28)';
  ctx.beginPath(); ctx.ellipse(fx, fy + 26 * scaleOverride, 42 * scaleOverride, 12 * scaleOverride, 0, 0, Math.PI * 2); ctx.fill();

  ctx.translate(fx, fy - 24 * scaleOverride);
  ctx.scale(farmer.facing * 1.9 * scaleOverride, 1.9 * scaleOverride);

  const step = Math.sin(farmer.stridePhase) * 9;
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(-7, 6); ctx.lineTo(-7 - step, 22); ctx.moveTo(7, 6); ctx.lineTo(7 + step, 22); ctx.stroke();
  ell(ctx, -7 - step, 23, 7.5, 4.2, '#5A2D18', 2.2);
  ell(ctx, 7 + step, 23, 7.5, 4.2, '#5A2D18', 2.2);

  rbox(ctx, -16, -24, 32, 32, 8, '#B8292F', 2.6);
  ctx.fillStyle = '#23140D'; ctx.fillRect(-15, -18, 30, 3);
  rbox(ctx, -14, -12, 28, 21, 6, '#3B5C7A', 2.6);
  ctx.fillStyle = '#F7EEDB'; ctx.fillRect(-9, -9, 18, 16); ctx.strokeRect(-9, -9, 18, 16);
  ctx.fillStyle = '#FFD87A'; ctx.fillRect(-11, -11, 3, 3); ctx.fillRect(8, -11, 3, 3);

  ell(ctx, 2, -33, 12, 12, '#F2C6A0', 2.6);
  ctx.fillStyle = '#6B3E26'; ctx.beginPath(); ctx.arc(3, -27, 9, 0, Math.PI); ctx.fill(); ctx.stroke();
  ell(ctx, 10, -33, 3.2, 2.6, '#D95D24', 1.8);
  ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(1, -39); ctx.lineTo(10, -36); ctx.stroke();

  ell(ctx, 1, -43, 25, 5.5, '#FFD87A', 2.6);
  rbox(ctx, -11, -55, 24, 12, 4, '#FFD87A', 2.6);
  ctx.fillStyle = '#B8292F'; ctx.fillRect(-11, -47, 24, 4);

  ctx.fillStyle = '#FFD87A'; ctx.fillRect(15, -18, 9, 12); ctx.strokeRect(15, -18, 9, 12);
  ctx.save();
  ctx.translate(12, -18);
  ctx.rotate(farmer.lungeState === 'WINDUP' ? -0.68 : Math.sin(timeSec * 8) * 0.15);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(24, -14); ctx.stroke();
  rbox(ctx, 19, -27, 16, 13, 3, '#DDE3E8', 2.6);
  ctx.restore();

  if (farmer.stunTimer > 0) {
    for (let i = 0; i < 3; i += 1) {
      const a = timeSec * 7 + (i * Math.PI * 2) / 3;
      ell(ctx, Math.cos(a) * 16, -63 + Math.sin(a) * 5, 4, 4, '#FFD87A', 2.2);
    }
  }
  ctx.restore();

  if (scaleOverride >= 0.8 && (farmer.stunTimer > 0 || chasing || farmer.mode === 'SEARCH' || farmer.mode === 'LURED')) {
    const label = farmer.stunTimer > 0 ? 'STUNNED!' : farmer.lungeState === 'WINDUP' ? 'CORNERING!' : farmer.mode === 'CHASE' ? 'SPOTTED!' : farmer.mode === 'LURED' ? 'DUH?' : 'SEARCHING ?';
    ctx.save(); ctx.font = '900 14px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(label).width + 18;
    const tagY = fy - 166 * scaleOverride;
    rbox(ctx, fx - w / 2, tagY, w, 24, 6, farmer.mode === 'CHASE' ? '#B8292F' : '#FFD87A', 2.8);
    ctx.fillStyle = farmer.mode === 'CHASE' ? '#F7EEDB' : '#23140D';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, fx, tagY + 12);
    ctx.restore();
  }
}

function ell(ctx, x, y, rx, ry, fill, lw) {
  ctx.fillStyle = fill; ctx.strokeStyle = '#23140D'; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}

function rbox(ctx, x, y, w, h, r, fill, lw) {
  ctx.fillStyle = fill; ctx.strokeStyle = '#23140D'; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke();
}
