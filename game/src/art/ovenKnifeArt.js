export function drawStageHazards(ctx, stage, fallingJars, clouds, camX, timeSec) {
  for (const s of stage.spills || []) {
    const x = s.x - camX;
    if (x < -120 || x > 1140) continue;
    ell(ctx, x, s.y, s.radius, s.radius * 0.44, '#9A5B25', 3);
    ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.ellipse(x - 10, s.y - 4, s.radius * 0.25, s.radius * 0.1, -0.2, 0, Math.PI * 2); ctx.fill();
  }

  for (const c of stage.covers || []) {
    if (c.broken) continue;
    const x = c.x - camX;
    if (x < -100 || x > 1120) continue;
    ctx.save(); ctx.translate(x + (c.shakeTimer > 0 ? Math.sin(timeSec * 55) * 4 : 0), c.y);
    ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3.2;
    if (c.kind === 'barrel') {
      box(ctx, -28, -42, 56, 70, 14, '#A05B32');
      ctx.fillStyle = '#23140D'; ctx.fillRect(-28, -22, 56, 5); ctx.fillRect(-28, 8, 56, 5);
    } else if (c.kind === 'spicesack') {
      ell(ctx, 0, -10, 30, 28, '#EFE0C1', 3.2);
      ctx.fillStyle = '#B8292F'; ctx.fillRect(-12, -18, 24, 14);
    } else {
      box(ctx, -34, -30, 68, 48, 8, '#E5B24A');
      ctx.strokeStyle = '#B8292F'; ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(-14, 18); ctx.moveTo(14, -30); ctx.lineTo(14, 18); ctx.stroke();
    }
    ctx.restore();
  }

  for (const oven of stage.ovens || []) {
    const x = oven.x - camX;
    if (x < -180 || x > 1200) continue;
    ctx.save(); ctx.translate(x, oven.y);
    if (oven.state === 'PREHEAT' || oven.state === 'ROASTING') {
      const fl = ctx.createRadialGradient(0, 18, 12, 0, 34, 120);
      fl.addColorStop(0, 'rgba(255,152,42,0.52)'); fl.addColorStop(1, 'rgba(217,93,36,0)');
      ctx.fillStyle = fl; ctx.beginPath(); ctx.ellipse(0, 38, 118, 40, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = oven.state === 'ROASTING' ? 'rgba(255,104,20,0.4)' : 'rgba(217,93,36,0.25)';
      ctx.strokeStyle = oven.state === 'ROASTING' ? '#B8292F' : '#D95D24'; ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.moveTo(-58, 18); ctx.lineTo(-112, 66); ctx.lineTo(112, 66); ctx.lineTo(58, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.strokeStyle = '#23140D'; ctx.lineWidth = 3.2;
    ctx.fillStyle = '#3B302C'; ctx.fillRect(-46, -162, 24, 62); ctx.strokeRect(-46, -162, 24, 62);
    box(ctx, 8, -126, 36, 26, 6, '#C96E36');
    box(ctx, -60, -102, 120, 122, 10, '#2D2421');
    box(ctx, -44, -48, 88, 56, 6, '#3B1915');
    if (oven.state === 'ROASTING' || oven.state === 'PREHEAT') drawRoaringFlames(ctx, timeSec);
    ell(ctx, 0, -76, 22, 18, '#FFD87A', 2.8);
    ctx.fillStyle = '#23140D'; ctx.font = '900 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('425F', 0, -72);
    if (oven.state === 'ROASTING') {
      box(ctx, -50, -188, 100, 22, 6, '#B8292F');
      ctx.fillStyle = '#F7EEDB'; ctx.font = '900 12px "Trebuchet MS", sans-serif'; ctx.fillText('OVEN BLAST!', 0, -173);
    }
    ctx.restore();
  }

  for (const k of stage.knives || []) {
    const x = k.x - camX;
    if (x < -160 || x > 1180) continue;
    ctx.save();
    ctx.fillStyle = 'rgba(184,41,47,0.14)';
    ctx.beginPath(); ctx.moveTo(x, k.y); ctx.ellipse(x, k.y, k.sweepRadius, k.sweepRadius * 0.66, 0, -Math.PI * 0.62, Math.PI * 0.52); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#B8292F'; ctx.lineWidth = 4.6; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.ellipse(x, k.y, k.sweepRadius, k.sweepRadius * 0.66, 0, -Math.PI * 0.62, Math.PI * 0.52); ctx.stroke();
    ctx.setLineDash([]); ell(ctx, x, k.y, 8, 8, '#6B3E26', 2.5);

    ctx.translate(k.bladeX - camX, k.bladeY); ctx.rotate(k.angle + Math.PI * 0.5); ctx.scale(1.85, 1.85);
    ctx.fillStyle = '#DDE3E8'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-8, 16); ctx.quadraticCurveTo(-9, -18, 0, -42); ctx.quadraticCurveTo(14, -12, 12, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-4, 12); ctx.quadraticCurveTo(-4, -16, 0, -37); ctx.lineTo(3, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFD87A'; ctx.fillRect(-5, 15, 14, 4);
    ctx.fillStyle = '#5A2D18'; ctx.fillRect(-4, 19, 9, 16); ctx.strokeRect(-4, 19, 9, 16);
    ctx.fillStyle = '#FFD87A'; ctx.fillRect(-1, 22, 3, 3); ctx.fillRect(-1, 29, 3, 3);
    ctx.restore();
  }
  for (const k of stage.knives || []) {
    const x = k.x - camX;
    if (x >= -160 && x <= 1180 && k.sweepRadius >= 80 && (k.telegraphing || k.activeSwing)) {
      ctx.save(); ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.2;
      box(ctx, x - 42, k.y - 26, 84, 20, 6, '#FFD87A');
      ctx.fillStyle = '#23140D'; ctx.font = '900 11px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`KNIFE ${Math.max(0.1, k.period * 0.72 - k.phase).toFixed(1)}s`, x, k.y - 12); ctx.restore();
    }
  }

  for (const jar of fallingJars) {
    const x = jar.x - camX;
    ell(ctx, x, jar.y, 28, 13, 'transparent', 2.5, '#B8292F');
    ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.8;
    box(ctx, x - 12, jar.y - jar.z - 16, 24, 30, 5, jar.spice === 'pepper' ? '#B8292F' : '#F7EEDB');
  }
  for (const c of clouds) {
    ctx.save(); ctx.globalAlpha = Math.min(0.65, c.ttl * 0.3);
    ell(ctx, c.x - camX, c.y - 14, c.radius * 0.72, c.radius * 0.72, c.type === 'pepper' ? '#D95D24' : '#F7EEDB', 2.5);
    ctx.restore();
  }
}

function drawRoaringFlames(ctx, t) {
  const sw = Math.sin(t * 14) * 4;
  ctx.fillStyle = '#B8292F';
  ctx.beginPath(); ctx.moveTo(-36, 5); ctx.quadraticCurveTo(-40, -24, -18 + sw * 0.5, -39); ctx.quadraticCurveTo(-8, -18, 0, -44);
  ctx.quadraticCurveTo(10, -20, 22 - sw * 0.5, -38); ctx.quadraticCurveTo(40, -22, 36, 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FF7A1A';
  ctx.beginPath(); ctx.moveTo(-26, 5); ctx.quadraticCurveTo(-24, -16, -8 + sw * 0.4, -31); ctx.quadraticCurveTo(0, -14, 12, -33);
  ctx.quadraticCurveTo(28, -14, 26, 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFD87A';
  ctx.beginPath(); ctx.moveTo(-15, 5); ctx.quadraticCurveTo(-9, -12, 0, -22); ctx.quadraticCurveTo(11, -12, 15, 5); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#FFD87A' : '#FF7A1A';
    ctx.beginPath(); ctx.arc(-22 + i * 11 + sw * 0.3, -24 - (i % 3) * 8, 2.5, 0, Math.PI * 2); ctx.fill();
  }
}

function box(ctx, x, y, w, h, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke(); }
function ell(ctx, x, y, rx, ry, fill, lw = 2.5, stroke = '#23140D') {
  ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill !== 'transparent') { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke();
}
