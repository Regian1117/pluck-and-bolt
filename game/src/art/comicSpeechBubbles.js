export function drawComicSpeechBubbles(ctx, barks, callouts, turkey, farmer, camX, skipJed = false) {
  const K = '#1E1713'; const C = '#F7EEDB';
  for (const bark of barks.active || []) {
    const isJed = bark.speaker === 'jed'; if (isJed && skipJed) continue;
    const dx = Math.max(150, Math.min(isJed ? 875 : 680, (isJed ? farmer.x : turkey.x + 170) - camX));
    const dy = Math.max(isJed ? 100 : 150, isJed ? farmer.y - 192 : turkey.y - turkey.z - 72);
    ctx.save(); ctx.font = '900 12.5px "Trebuchet MS",sans-serif'; const pW = isJed ? 28 : 0; const bW = ctx.measureText(bark.text).width + 24 + pW;
    ctx.fillStyle = C; ctx.strokeStyle = K; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.roundRect(dx - bW / 2, dy - 28, bW, 28, 8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dx - 6, dy - 1); ctx.lineTo(dx + (isJed ? 2 : 10), dy + 10); ctx.lineTo(dx + 7, dy - 1); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C; ctx.fillRect(dx - 5, dy - 3, 11, 4);
    if (isJed) {
      const px = dx - bW / 2 + 15; const py = dy - 14;
      ctx.fillStyle = '#F2C6A0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py + 2, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6B3E26'; ctx.beginPath(); ctx.arc(px, py + 4, 5, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#FFD87A'; ctx.beginPath(); ctx.ellipse(px, py - 4, 11, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = K; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(bark.text, dx + pW / 2, dy - 14); ctx.restore();
  }
  for (const c of callouts || []) {
    const cx = c.x - camX; const cy = Math.max(92, c.y); ctx.save(); ctx.globalAlpha = Math.min(1, c.ttl / 0.3);
    ctx.font = '900 22px Georgia,"Palatino Linotype",serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = K;
    ctx.strokeText(c.text, cx + 2, cy + 3); ctx.fillStyle = '#D95D24'; ctx.fillText(c.text, cx + 2, cy + 3);
    ctx.strokeText(c.text, cx, cy); ctx.fillStyle = c.tone === 'crimson' ? '#FF9E57' : c.tone === 'sage' ? '#B9E89C' : '#FFD87A'; ctx.fillText(c.text, cx, cy); ctx.restore();
  }
}
