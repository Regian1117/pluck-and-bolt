export function drawTurkeySprite(ctx, t, breed, camX, timeSec, scaleOverride = 1) {
  const sx = t.x - camX; const bodyY = t.y - t.z;
  if (t.hidingIn) { drawBarrelPeek(ctx, t.hidingIn.x - camX, t.hidingIn.y); return; }

  ctx.save();
  if (t.invulnTimer > 0 && Math.floor(timeSec * 16) % 2 === 0) ctx.globalAlpha = 0.55;
  const sh = Math.max(0.42, 1 - t.z / 210) * scaleOverride;
  ctx.fillStyle = 'rgba(35,20,13,0.28)';
  ctx.beginPath(); ctx.ellipse(sx, t.y + 24, 38 * sh, 11 * sh, 0, 0, Math.PI * 2); ctx.fill();

  if (t.sprinting || t.vaultTimer > 0) {
    ctx.strokeStyle = '#FFD87A'; ctx.lineWidth = 3.5;
    for (let i = 0; i < 4; i += 1) {
      const fx = sx - t.facing * (44 + i * 16); const fy = bodyY - 26 + i * 13;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - t.facing * 18, fy); ctx.stroke();
      ctx.fillStyle = i % 2 === 0 ? '#D95D24' : '#FFD87A';
      ctx.beginPath(); ctx.ellipse(fx - 12, fy + 4, 7, 3, -0.3 + i * 0.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  ctx.translate(sx, bodyY - 12 * scaleOverride);
  ctx.scale(t.facing * t.squashX * 1.88 * scaleOverride, t.squashY * 1.88 * scaleOverride);

  const air = !t.grounded;
  const kick = air ? Math.sin(timeSec * 28) * 6 : Math.sin(t.stridePhase) * 8;
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, 8); ctx.lineTo(-6 - kick, air ? 16 : 19); ctx.moveTo(5, 8); ctx.lineTo(6 + kick, air ? 14 : 19); ctx.stroke();
  ell(ctx, -6 - kick, air ? 16 : 19, 6, 2.6, '#F29F3D', 2.2);
  ell(ctx, 6 + kick, air ? 14 : 19, 6, 2.6, '#F29F3D', 2.2);

  const bands = ['#5A2D18', '#B8292F', '#D95D24', '#FFD87A', '#D95D24', '#B8292F'];
  for (let i = 0; i < bands.length; i += 1) {
    ctx.save(); ctx.translate(-13, -3);
    ctx.rotate(-2.78 + i * 0.27 + Math.sin(timeSec * 7 + i) * 0.04);
    ell(ctx, 16, 0, 17, 6.2, bands[i], 2.2);
    ctx.fillStyle = '#F7EEDB'; ctx.beginPath(); ctx.ellipse(27, 0, 4.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(24, 0); ctx.stroke();
    ctx.restore();
  }

  ell(ctx, 0, 0, 20, 16, breed ? breed.plumage : '#C85A26', 2.8);
  ctx.fillStyle = breed ? breed.accent : '#FFD87A';
  ctx.beginPath(); ctx.ellipse(7, 2, 10, 9, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(3, 1, 7, -0.5, 0.8); ctx.arc(7, 5, 6, -0.4, 0.9); ctx.stroke();

  ctx.save(); ctx.translate(-1, -2);
  ctx.rotate(t.fluttering ? Math.sin(timeSec * 36) * 0.85 - 0.55 : Math.sin(t.stridePhase * 1.3) * 0.18);
  ell(ctx, -2, 4, 13, 7, '#5A2D18', 2.4);
  ctx.strokeStyle = '#FFD87A'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(-4, 5, 7, 0.4, 2.3); ctx.arc(-8, 4, 5, 0.6, 2.4); ctx.stroke();
  ctx.restore();

  ell(ctx, 14, -15, 10, 10, '#4B677E', 2.8);
  ell(ctx, 17, -6, 4.2, 7.2, '#B8292F', 2.4);
  ctx.fillStyle = '#B8292F'; ctx.beginPath(); ctx.ellipse(22, -21, 3.5, 5, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#FFD87A'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(21, -17); ctx.lineTo(35, -15); ctx.lineTo(22, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -12); ctx.lineTo(32, -8); ctx.lineTo(21, -9); ctx.closePath(); ctx.fill(); ctx.stroke();

  ell(ctx, 17, -17, 4.8, 4.8, '#F7EEDB', 2.4);
  ctx.fillStyle = '#23140D'; ctx.beginPath(); ctx.arc(18.6, -17, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F7EEDB'; ctx.beginPath(); ctx.arc(19.4, -18, 0.9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(11, -24); ctx.lineTo(22, -20); ctx.stroke();
  ctx.restore();
}

export function drawFeatherDecoys(ctx, decoys, camX, aimX, aimY, showReticle) {
  for (const d of decoys) {
    const dx = d.x - camX; const dy = d.y - d.z;
    ctx.save();
    ctx.fillStyle = 'rgba(35,20,13,0.22)'; ctx.beginPath(); ctx.ellipse(dx, d.y + 10, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    if (d.landed) { ctx.strokeStyle = '#FFD87A'; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(dx, dy, 20 + Math.sin(d.spin) * 4, 0, Math.PI * 2); ctx.stroke(); }
    ctx.translate(dx, dy); ctx.rotate(d.spin);
    ell(ctx, 0, 0, 14, 6, d.pepperCloud ? '#B8292F' : '#FFD87A', 2.5);
    ctx.restore();
  }
  if (showReticle && Number.isFinite(aimX)) {
    ctx.save(); ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.arc(aimX, aimY, 13, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.arc(aimX, aimY, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

function drawBarrelPeek(ctx, hx, hy) {
  ctx.save(); ctx.translate(hx, hy - 34);
  ['#B8292F', '#D95D24', '#FFD87A'].forEach((col, i) => {
    ctx.save(); ctx.rotate(-0.4 + i * 0.4); ell(ctx, -20, -8, 12, 5, col, 2.5); ctx.restore();
  });
  ctx.fillStyle = '#6B3E26'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-24, -14, 48, 9, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#23140D'; ctx.fillRect(-16, -5, 32, 11);
  ctx.fillStyle = '#F7EEDB'; ctx.beginPath(); ctx.arc(-6, 0, 4.2, 0, Math.PI * 2); ctx.arc(6, 0, 4.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#23140D'; ctx.beginPath(); ctx.arc(-5, 0, 2, 0, Math.PI * 2); ctx.arc(7, 0, 2, 0, Math.PI * 2); ctx.fill();
  ell(ctx, 13, 4, 3.5, 5, '#B8292F', 2);
  ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.roundRect(-28, -38, 56, 20, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#23140D'; ctx.font = '900 12px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('HIDDEN!', 0, -28); ctx.restore();
}

function ell(ctx, x, y, rx, ry, fill, lw) {
  ctx.fillStyle = fill; ctx.strokeStyle = '#23140D'; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}
