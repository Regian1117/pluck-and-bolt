export function drawComicSpeechBubbles(ctx, barks, callouts, turkey, farmer, camX) {
  for (const bark of barks.active || []) {
    const isJed = bark.speaker === 'jed';
    const anchorX = (isJed ? farmer.x : turkey.x) - camX;
    const anchorY = isJed ? farmer.y - 108 : turkey.y - turkey.z - 64;
    const drawX = Math.max(125, Math.min(895, anchorX));
    const drawY = Math.max(88, anchorY);

    ctx.save();
    ctx.font = '800 13px "Trebuchet MS", sans-serif';
    const textW = ctx.measureText(bark.text).width;
    const boxW = textW + 24;
    const boxH = 26;

    ctx.fillStyle = '#F7EEDB';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(drawX - boxW / 2, drawY - boxH, boxW, boxH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E1713';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bark.text, drawX, drawY - boxH / 2);
    ctx.restore();
  }

  for (const c of callouts || []) {
    const cx = c.x - camX;
    const cy = Math.max(80, c.y);
    const alpha = Math.min(1, c.ttl / 0.3);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 16px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(c.text).width + 20;
    ctx.fillStyle = c.tone === 'crimson' ? '#B8292F' : c.tone === 'sage' ? '#4A6B49' : '#FFD87A';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, cy - 15, w, 30, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = c.tone === 'crimson' || c.tone === 'sage' ? '#F7EEDB' : '#1E1713';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.text, cx, cy);
    ctx.restore();
  }
}
