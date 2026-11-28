export function drawComicSpeechBubbles(ctx, barks, callouts, turkey, farmer, camX) {
  for (const bark of barks.active || []) {
    const isJed = bark.speaker === 'jed';
    const anchorX = (isJed ? farmer.x : turkey.x) - camX;
    const anchorY = (isJed ? farmer.y - 108 : turkey.y - turkey.z - 68);
    const drawX = Math.max(115, Math.min(909, anchorX));
    const drawY = Math.max(88, anchorY);

    ctx.save();
    ctx.font = '800 13px "Trebuchet MS", sans-serif';
    const padX = 12;
    const textW = ctx.measureText(bark.text).width;
    const boxW = textW + padX * 2;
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
    const cy = c.y;
    const alpha = Math.min(1, c.ttl / 0.3);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 16px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(c.text).width + 18;
    ctx.fillStyle = c.tone === 'crimson' ? '#B8292F' : c.tone === 'sage' ? '#4A6B49' : '#FFD87A';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, cy - 14, w, 28, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = c.tone === 'crimson' || c.tone === 'sage' ? '#F7EEDB' : '#1E1713';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.text, cx, cy);
    ctx.restore();
  }
}
