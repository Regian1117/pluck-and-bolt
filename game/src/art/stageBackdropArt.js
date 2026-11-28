import { STAGE_THEMES } from './autumnPaletteTokens.js';
export function drawStageBackdrop(ctx, stage, camX, timeSec) {
  const theme = STAGE_THEMES[stage.id] || STAGE_THEMES[1];
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 185);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(1, theme.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 1024, 185);

  ctx.fillStyle = 'rgba(255, 216, 122, 0.55)';
  ctx.beginPath();
  ctx.arc(760 - (camX * 0.03) % 240, 86, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.wall;
  ctx.fillRect(0, 96, 1024, 82);
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 178);
  ctx.lineTo(1024, 178);
  ctx.stroke();

  const span = 220;
  const offset = -(camX * 0.55) % span;
  for (let x = offset - span; x < 1220; x += span) {
    if (stage.id === 1) {
      // Woodblock gable barn silhouette & split-rail fence + ribbed pumpkin
      ctx.fillStyle = '#B8292F';
      ctx.beginPath();
      ctx.moveTo(x + 12, 134);
      ctx.lineTo(x + 48, 102);
      ctx.lineTo(x + 84, 134);
      ctx.lineTo(x + 84, 178);
      ctx.lineTo(x + 12, 178);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6B3E26';
      ctx.fillRect(x + 92, 134, 12, 44);
      ctx.fillRect(x + 84, 146, 136, 7);
      ctx.fillStyle = '#D95D24';
      ctx.beginPath();
      ctx.ellipse(x + 150, 166, 16, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4A6B49';
      ctx.fillRect(x + 148, 150, 4, 7);
    } else if (stage.id === 2) {
      // Sunlit timber rafters, hay loft, and warm barn lantern
      ctx.fillStyle = '#6B3E26';
      ctx.fillRect(x + 8, 96, 18, 82);
      ctx.fillRect(x + 8, 96, 210, 12);
      ctx.fillStyle = '#E5B24A';
      ctx.fillRect(x + 48, 122, 74, 42);
      ctx.strokeRect(x + 48, 122, 74, 42);
      ctx.fillStyle = '#FFD87A';
      ctx.beginPath();
      ctx.arc(x + 168, 132, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (stage.id === 3) {
      // Tiered spice pantry shelves, spice jars, and hanging pepper bundles
      ctx.fillStyle = '#6B3E26';
      ctx.fillRect(x + 14, 120, 165, 8);
      ctx.fillRect(x + 14, 152, 165, 8);
      ctx.fillStyle = '#B8292F';
      ctx.fillRect(x + 30, 98, 18, 22);
      ctx.strokeRect(x + 30, 98, 18, 22);
      ctx.fillStyle = '#4A6B49';
      ctx.fillRect(x + 68, 96, 20, 24);
      ctx.strokeRect(x + 68, 96, 20, 24);
      ctx.fillStyle = '#FFD87A';
      ctx.fillRect(x + 112, 128, 22, 24);
      ctx.strokeRect(x + 112, 128, 22, 24);
    } else {
      // Stage 4: Thanksgiving kitchen hearth arch, timber pot rack with copper pans, shelf & pumpkin pie
      ctx.fillStyle = '#6B3E26';
      ctx.fillRect(x, 96, 220, 11);
      // Warm brick hearth alcove
      ctx.fillStyle = '#B84B32';
      ctx.beginPath();
      ctx.roundRect(x + 16, 114, 72, 64, [24, 24, 0, 0]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FF7A1A';
      ctx.beginPath();
      ctx.roundRect(x + 32, 138, 40, 40, [14, 14, 0, 0]);
      ctx.fill();
      ctx.stroke();
      // Hanging copper pot & skillet on iron hooks
      ctx.beginPath();
      ctx.moveTo(x + 118, 107);
      ctx.lineTo(x + 118, 124);
      ctx.moveTo(x + 152, 107);
      ctx.lineTo(x + 152, 122);
      ctx.stroke();
      ctx.fillStyle = '#C96E36';
      ctx.beginPath();
      ctx.arc(x + 118, 134, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D95D24';
      ctx.beginPath();
      ctx.roundRect(x + 140, 122, 24, 18, 4);
      ctx.fill();
      ctx.stroke();
      // Shelf with golden pumpkin pie
      ctx.fillStyle = '#6B3E26';
      ctx.fillRect(x + 174, 144, 42, 6);
      ctx.fillStyle = '#FFD87A';
      ctx.beginPath();
      ctx.ellipse(x + 195, 141, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Playable corridor floor (warm wood planks + subtle kitchen checker in Stage 4)
  ctx.fillStyle = theme.floorA;
  ctx.fillRect(0, 178, 1024, 462);
  const plankOffset = -(camX) % 128;
  ctx.fillStyle = theme.floorB;
  for (let row = 0; row < 5; row += 1) {
    const py = 195 + row * 82;
    ctx.fillRect(0, py, 1024, 3);
    for (let px = plankOffset - 128 + row * 40; px < 1160; px += 128) {
      if (stage.id === 4 && row % 2 === 0) {
        ctx.fillStyle = 'rgba(247, 238, 219, 0.22)';
        ctx.fillRect(px, py + 3, 64, 79);
        ctx.fillStyle = theme.floorB;
      }
      ctx.fillRect(px, py, 3, 82);
    }
  }

  // Glowing Freedom Gate arch in Stage 4 (cleanly below wall baseboard)
  if (stage.freedomGateX) {
    const gx = stage.freedomGateX - camX;
    if (gx > -120 && gx < 1140) {
      ctx.save();
      ctx.fillStyle = '#FFD87A';
      ctx.strokeStyle = '#1E1713';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(gx - 34, 214, 68, 326, [26, 26, 8, 8]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4A6B49';
      ctx.beginPath();
      ctx.roundRect(gx - 22, 252, 44, 276, [18, 18, 4, 4]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E1713';
      ctx.font = '900 12px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FREEDOM', gx, 232);
      ctx.fillText('EXIT ->', gx, 246);
      ctx.restore();
    }
  }

  // Floating autumn leaves
  ctx.save();
  for (let i = 0; i < 7; i += 1) {
    const lx = ((i * 183 - camX * 0.4 + timeSec * 36) % 1060 + 1060) % 1060 - 20;
    const ly = 72 + Math.sin(timeSec * 1.8 + i) * 28 + (i % 3) * 140;
    ctx.fillStyle = i % 2 === 0 ? '#D95D24' : '#B8292F';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 6, 3.2, timeSec + i, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
