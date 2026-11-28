export function drawStageHazards(ctx, stage, fallingJars, clouds, camX, timeSec) {
  for (const s of stage.spills || []) {
    const x = s.x - camX;
    if (x < -120 || x > 1140) continue;
    ctx.save();
    ctx.fillStyle = '#9A5B25';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(x, s.y, s.radius, s.radius * 0.44, 0, 0, Math.PI * 2);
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
      ctx.roundRect(-23, -27, 46, 50, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E1713';
      ctx.fillRect(-23, -13, 46, 4);
      ctx.fillRect(-23, 7, 46, 4);
    } else if (c.kind === 'spicesack') {
      ctx.fillStyle = '#EFE0C1';
      ctx.beginPath();
      ctx.ellipse(0, -2, 25, 22, 0, 0, Math.PI * 2);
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
      ctx.fillStyle = oven.state === 'ROASTING' ? 'rgba(255, 102, 16, 0.48)' : 'rgba(217, 93, 36, 0.30)';
      ctx.strokeStyle = oven.state === 'ROASTING' ? '#B8292F' : '#D95D24';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, 22, oven.heatRadius * 0.68, oven.heatRadius * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Chimney flue + simmering copper pot
    ctx.fillStyle = '#3B302C';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.8;
    ctx.fillRect(-26, -58, 14, 24);
    ctx.strokeRect(-26, -58, 14, 24);
    ctx.fillStyle = '#C96E36';
    ctx.beginPath();
    ctx.roundRect(6, -50, 22, 14, 4);
    ctx.fill();
    ctx.stroke();

    // Cast-iron stove body
    ctx.fillStyle = '#2B2320';
    ctx.beginPath();
    ctx.roundRect(-38, -38, 76, 60, 7);
    ctx.fill();
    ctx.stroke();

    // Glowing ember grate + iron bars + brass latch
    ctx.fillStyle = oven.state === 'ROASTING' ? '#FF7A1A' : oven.state === 'PREHEAT' ? '#D95D24' : '#4A3A34';
    ctx.beginPath();
    ctx.roundRect(-26, -12, 52, 28, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, -12);
    ctx.lineTo(-10, 16);
    ctx.moveTo(8, -12);
    ctx.lineTo(8, 16);
    ctx.stroke();
    ctx.fillStyle = '#FFD87A';
    ctx.fillRect(28, -2, 6, 12);

    // 425F brass dial plate
    ctx.beginPath();
    ctx.roundRect(-22, -33, 44, 15, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1E1713';
    ctx.font = '900 11px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('425F', 0, -22);

    // Heat shimmer waves when roasting
    if (oven.state === 'ROASTING') {
      ctx.strokeStyle = '#FF7A1A';
      ctx.lineWidth = 2;
      for (let w = -1; w <= 1; w += 1) {
        const waveX = w * 14;
        const shift = Math.sin(timeSec * 10 + w) * 3;
        ctx.beginPath();
        ctx.moveTo(waveX, -52);
        ctx.quadraticCurveTo(waveX + 5 + shift, -62, waveX, -72);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  for (const k of stage.knives || []) {
    const x = k.x - camX;
    if (x < -140 || x > 1160) continue;
    ctx.save();
    // High-contrast crimson/amber knife sweep danger arc
    ctx.fillStyle = 'rgba(184, 41, 47, 0.16)';
    ctx.beginPath();
    ctx.moveTo(x, k.y);
    ctx.ellipse(x, k.y, k.sweepRadius, k.sweepRadius * 0.66, 0, -Math.PI * 0.62, Math.PI * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#B8292F';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(x, k.y, k.sweepRadius, k.sweepRadius * 0.66, 0, -Math.PI * 0.62, Math.PI * 0.52);
    ctx.stroke();
    ctx.strokeStyle = '#D95D24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(x, k.y, k.sweepRadius - 5, (k.sweepRadius - 5) * 0.66, 0, -Math.PI * 0.62, Math.PI * 0.52);
    ctx.stroke();

    const bx = k.bladeX - camX;
    const by = k.bladeY;
    ctx.translate(bx, by);
    ctx.rotate(k.angle + Math.PI * 0.5);
    ctx.fillStyle = '#DDE3E8';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-7, 14);
    ctx.quadraticCurveTo(-8, -14, 0, -34);
    ctx.quadraticCurveTo(13, -10, 11, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Steel specular glint
    ctx.strokeStyle = '#F7EEDB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-2, -22);
    ctx.lineTo(-2, 6);
    ctx.stroke();
    // Walnut handle + brass bolster
    ctx.fillStyle = '#FFD87A';
    ctx.strokeStyle = '#1E1713';
    ctx.fillRect(-5, 13, 14, 4);
    ctx.fillStyle = '#6B3E26';
    ctx.fillRect(-4, 17, 9, 15);
    ctx.strokeRect(-4, 17, 9, 15);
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
