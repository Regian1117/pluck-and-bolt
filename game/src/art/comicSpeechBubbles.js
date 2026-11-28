export function drawComicSpeechBubbles(ctx, barks, callouts, turkey, farmer, camX, skipJed = false) {
  for (const bark of barks.active || []) {
    const isJed = bark.speaker === 'jed';
    if (isJed && skipJed) continue;
    const ax = (isJed ? farmer.x : turkey.x) - camX;
    const ay = isJed ? farmer.y - 192 : turkey.y - turkey.z - 122;
    const dx = Math.max(150, Math.min(875, ax));
    const dy = Math.max(94, ay);

    ctx.save();
    ctx.font = '900 13px "Trebuchet MS", sans-serif';
    const textW = ctx.measureText(bark.text).width;
    const portW = isJed ? 28 : 0;
    const boxW = textW + 24 + portW;
    const boxH = 28;

    ctx.fillStyle = '#F7EEDB'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.roundRect(dx - boxW / 2, dy - boxH, boxW, boxH, 8); ctx.fill(); ctx.stroke();
    if (isJed) drawMiniJedPortrait(ctx, dx - boxW / 2 + 15, dy - boxH / 2);

    ctx.fillStyle = '#23140D'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(bark.text, dx + portW / 2, dy - boxH / 2);
    ctx.restore();
  }

  for (const c of callouts || []) {
    const cx = c.x - camX;
    const cy = Math.max(84, c.y);
    ctx.save();
    ctx.globalAlpha = Math.min(1, c.ttl / 0.3);
    ctx.font = '900 16px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(c.text).width + 22;
    ctx.fillStyle = c.tone === 'crimson' ? '#B8292F' : c.tone === 'sage' ? '#4A6B49' : '#FFD87A';
    ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - 15, w, 30, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c.tone === 'crimson' || c.tone === 'sage' ? '#F7EEDB' : '#23140D';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(c.text, cx, cy);
    ctx.restore();
  }
}

function drawMiniJedPortrait(ctx, px, py) {
  ctx.save();
  ctx.fillStyle = '#F2C6A0'; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(px, py + 2, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#6B3E26'; ctx.beginPath(); ctx.arc(px, py + 4, 5, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.ellipse(px, py - 4, 11, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}
