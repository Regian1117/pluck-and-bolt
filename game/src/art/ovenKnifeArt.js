export function drawStageHazards(ctx, stage, fallingJars, clouds, camX, timeSec) {
  for (const s of stage.spills || []) {
    const x = s.x - camX;
    if (x < -120 || x > 1140) continue;
    ctx.save();
    ctx.fillStyle = '#9A5B25';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(x, s.y, s.radius, s.radius * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD87A';
    ctx.beginPath();
    ctx.ellipse(x - 10, s.y - 4, s.radius * 0.25, s.radius * 0.1, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const c of stage.covers || []) {
    if (c.broken) continue;
    const x = c.x - camX;
    if (x < -90 || x > 1110) continue;
    ctx.save();
    ctx.translate(x + (c.shakeTimer > 0 ? Math.sin(timeSec * 55) * 4 : 0), c.y);
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 3;
    if (c.kind === 'barrel') {
      ctx.fillStyle = '#A05B32';
      ctx.beginPath();
      ctx.roundRect(-22, -26, 44, 48, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E1713';
      ctx.fillRect(-22, -13, 44, 4);
      ctx.fillRect(-22, 7, 44, 4);
    } else if (c.kind === 'spicesack') {
      ctx.fillStyle = '#EFE0C1';
      ctx.beginPath();
      ctx.ellipse(0, -2, 24, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#B8292F';
      ctx.fillRect(-10, -10, 20, 12);
    } else {
      ctx.fillStyle = '#E5B24A';
      ctx.beginPath();
      ctx.roundRect(-28, -22, 56, 38, 6);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#B8292F';
      ctx.beginPath();
      ctx.moveTo(-12, -22);
      ctx.lineTo(-12, 16);
      ctx.moveTo(12, -22);
      ctx.lineTo(12, 16);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const oven of stage.ovens || []) {
    const x = oven.x - camX;
    if (x < -140 || x > 1160) continue;
    ctx.save();
    ctx.translate(x, oven.y);

    if (oven.state === 'PREHEAT' || oven.state === 'ROASTING') {
      ctx.fillStyle = oven.state === 'ROASTING' ? 'rgba(255, 122, 26, 0.34)' : 'rgba(255, 216, 122, 0.24)';
      ctx.strokeStyle = oven.state === 'ROASTING' ? '#B8292F' : '#D95D24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 20, oven.heatRadius * 0.65, oven.heatRadius * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#2B2320';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-34, -36, 68, 56, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = oven.state === 'ROASTING' ? '#FF7A1A' : oven.state === 'PREHEAT' ? '#D95D24' : '#4A3A34';
    ctx.beginPath();
    ctx.roundRect(-22, -14, 44, 26, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFD87A';
    ctx.beginPath();
    ctx.roundRect(-20, -32, 40, 14, 4);
    ctx.fill();
    ctx.fillStyle = '#1E1713';
    ctx.font = '900 10px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('425F', 0, -22);
    ctx.restore();
  }

  for (const k of stage.knives || []) {
    const x = k.x - camX;
    if (x < -140 || x > 1160) continue;
    ctx.save();
    ctx.strokeStyle = k.telegraphing ? 'rgba(184, 41, 47, 0.55)' : 'rgba(30, 23, 19, 0.25)';
    ctx.lineWidth = k.telegraphing ? 3 : 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.ellipse(x, k.y, k.sweepRadius, k.sweepRadius * 0.68, 0, -Math.PI * 0.72, Math.PI * 0.72);
    ctx.stroke();
    ctx.setLineDash([]);

    const bx = k.bladeX - camX;
    const by = k.bladeY;
    ctx.translate(bx, by);
    ctx.rotate(k.angle + Math.PI * 0.5);
    ctx.fillStyle = '#DDE3E8';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6, 12);
    ctx.lineTo(0, -28);
    ctx.lineTo(10, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6B3E26';
    ctx.fillRect(-4, 12, 8, 12);
    ctx.strokeRect(-4, 12, 8, 12);
    ctx.restore();
  }

  for (const jar of fallingJars) {
    const x = jar.x - camX;
    ctx.save();
    ctx.strokeStyle = '#B8292F';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, jar.y, 26, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = jar.spice === 'pepper' ? '#B8292F' : '#F7EEDB';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x - 10, jar.y - jar.z - 14, 20, 26, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  for (const c of clouds) {
    const x = c.x - camX;
    ctx.save();
    ctx.globalAlpha = Math.min(0.65, c.ttl * 0.3);
    ctx.fillStyle = c.type === 'pepper' ? '#D95D24' : '#F7EEDB';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, c.y - 12, c.radius * 0.68, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}
