import { STAGE_THEMES } from './autumnPaletteTokens.js';
export function drawStageBackdrop(ctx, stage, camX, timeSec) {
  const theme = STAGE_THEMES[stage.id] || STAGE_THEMES[1];
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 185);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(1, theme.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 1024, 185);

  // Warm sun / lantern horizon glow
  ctx.fillStyle = 'rgba(255, 216, 122, 0.55)';
  ctx.beginPath();
  ctx.arc(760 - (camX * 0.03) % 240, 88, 48, 0, Math.PI * 2);
  ctx.fill();

  // Stage-specific midground wall band (y 90..175)
  ctx.fillStyle = theme.wall;
  ctx.fillRect(0, 108, 1024, 70);
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 178);
  ctx.lineTo(1024, 178);
  ctx.stroke();

  const span = 180;
  const offset = -(camX * 0.55) % span;
  for (let x = offset - span; x < 1180; x += span) {
    if (stage.id === 1) {
      ctx.fillStyle = '#6B3E26';
      ctx.fillRect(x, 128, 12, 50);
      ctx.fillRect(x - 40, 142, 180, 7);
      ctx.fillStyle = '#D95D24';
      ctx.beginPath();
      ctx.ellipse(x + 48, 168, 14, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (stage.id === 2) {
      ctx.fillStyle = '#8F5A36';
      ctx.fillRect(x, 96, 18, 82);
      ctx.fillStyle = '#FFD87A';
      ctx.fillRect(x + 46, 112, 62, 40);
      ctx.strokeRect(x + 46, 112, 62, 40);
    } else if (stage.id === 3) {
      ctx.fillStyle = '#6B3E26';
      ctx.fillRect(x + 12, 124, 128, 8);
      ctx.fillStyle = '#B8292F';
      ctx.fillRect(x + 28, 102, 18, 22);
      ctx.fillStyle = '#4A6B49';
      ctx.fillRect(x + 62, 100, 20, 24);
      ctx.fillStyle = '#FFD87A';
      ctx.fillRect(x + 98, 104, 18, 20);
    } else {
      ctx.fillStyle = '#F7EEDB';
      ctx.fillRect(x + 30, 100, 64, 56);
      ctx.strokeRect(x + 30, 100, 64, 56);
      ctx.fillStyle = '#C96E36';
      ctx.beginPath();
      ctx.arc(x + 125, 134, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Playable corridor floorboards / pasture
  ctx.fillStyle = theme.floorA;
  ctx.fillRect(0, 178, 1024, 462);
  const plankOffset = -(camX) % 128;
  ctx.fillStyle = theme.floorB;
  for (let row = 0; row < 5; row += 1) {
    const py = 195 + row * 82;
    ctx.fillRect(0, py, 1024, 3);
    for (let px = plankOffset - 128 + row * 40; px < 1160; px += 128) {
      ctx.fillRect(px, py, 3, 82);
    }
  }

  // Freedom Gate at Stage 4 exit
  if (stage.freedomGateX) {
    const gx = stage.freedomGateX - camX;
    if (gx > -120 && gx < 1140) {
      ctx.save();
      ctx.fillStyle = '#FFD87A';
      ctx.strokeStyle = '#1E1713';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(gx - 28, 185, 56, 360, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4A6B49';
      ctx.fillRect(gx - 18, 210, 36, 310);
      ctx.fillStyle = '#1E1713';
      ctx.font = '900 13px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FREEDOM', gx, 202);
      ctx.restore();
    }
  }

  // Floating autumn leaves
  ctx.save();
  for (let i = 0; i < 8; i += 1) {
    const lx = ((i * 173 - camX * 0.4 + timeSec * 36) % 1060 + 1060) % 1060 - 20;
    const ly = 72 + Math.sin(timeSec * 1.8 + i) * 32 + (i % 3) * 140;
    ctx.fillStyle = i % 2 === 0 ? '#D95D24' : '#B8292F';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 6, 3.2, timeSec + i, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
