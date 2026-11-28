export function drawFarmerSprite(ctx, farmer, camX, timeSec) {
  const fx = farmer.x - camX;
  const fy = farmer.y;

  // Lantern vision cone
  ctx.save();
  ctx.translate(fx + farmer.facing * 16, fy - 12);
  ctx.rotate(farmer.lanternAngle);
  const coneGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 290);
  if (farmer.mode === 'CHASE' || farmer.lungeState !== 'IDLE') {
    coneGrad.addColorStop(0, 'rgba(255, 122, 26, 0.36)');
    coneGrad.addColorStop(1, 'rgba(184, 41, 47, 0.02)');
  } else {
    coneGrad.addColorStop(0, 'rgba(255, 216, 122, 0.30)');
    coneGrad.addColorStop(1, 'rgba(255, 216, 122, 0.02)');
  }
  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 290, -0.52, 0.52);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Lunge windup telegraph arrow
  if (farmer.lungeState === 'WINDUP' || farmer.lungeState === 'LUNGE') {
    ctx.save();
    ctx.strokeStyle = '#B8292F';
    ctx.fillStyle = 'rgba(184, 41, 47, 0.24)';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + farmer.lungeDirX * 145, fy + farmer.lungeDirY * 145);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  ctx.save();
  ctx.fillStyle = 'rgba(30,23,19,0.28)';
  ctx.beginPath();
  ctx.ellipse(fx, fy + 18, 26, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(fx, fy);
  ctx.scale(farmer.facing, 1);

  const step = Math.sin(farmer.stridePhase) * 9;
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-7, 6);
  ctx.lineTo(-7 - step, 20);
  ctx.moveTo(7, 6);
  ctx.lineTo(7 + step, 20);
  ctx.stroke();

  // Boots
  ctx.fillStyle = '#6B3E26';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(-7 - step, 21, 7, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(7 + step, 21, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Overalls & plaid torso
  ctx.fillStyle = '#B8292F';
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-16, -24, 32, 32, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#3B5C7A';
  ctx.beginPath();
  ctx.roundRect(-14, -12, 28, 21, 6);
  ctx.fill();
  ctx.stroke();

  // Head + beard
  ctx.fillStyle = '#F2C6A0';
  ctx.beginPath();
  ctx.arc(2, -33, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#6B3E26';
  ctx.beginPath();
  ctx.arc(3, -27, 9, 0, Math.PI);
  ctx.fill();
  ctx.stroke();

  // Straw hat
  ctx.fillStyle = '#FFD87A';
  ctx.beginPath();
  ctx.ellipse(1, -42, 21, 5.5, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(-10, -54, 22, 12, 4);
  ctx.fill();
  ctx.stroke();

  // Raised net / carving ladle
  const armRot = farmer.lungeState === 'WINDUP' ? -0.9 : Math.sin(timeSec * 8) * 0.15;
  ctx.save();
  ctx.translate(14, -14);
  ctx.rotate(armRot);
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(22, -16);
  ctx.stroke();
  ctx.fillStyle = '#DDE3E8';
  ctx.beginPath();
  ctx.roundRect(18, -26, 14, 12, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Dizzy stars if stunned
  if (farmer.stunTimer > 0) {
    for (let i = 0; i < 3; i += 1) {
      const a = timeSec * 7 + (i * Math.PI * 2) / 3;
      ctx.fillStyle = '#FFD87A';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 16, -60 + Math.sin(a) * 5, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();

  // Comic emblem above Farmer Jed
  if (farmer.stunTimer > 0 || farmer.mode === 'CHASE' || farmer.mode === 'SEARCH' || farmer.mode === 'LURED') {
    const label = farmer.stunTimer > 0 ? 'STUNNED!' : farmer.mode === 'CHASE' ? 'SPOTTED !' : farmer.mode === 'LURED' ? 'DUH ?' : 'SEARCH ?';
    const bg = farmer.mode === 'CHASE' ? '#B8292F' : '#FFD87A';
    const fg = farmer.mode === 'CHASE' ? '#F7EEDB' : '#1E1713';
    ctx.save();
    ctx.font = '900 13px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(label).width + 16;
    ctx.fillStyle = bg;
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(fx - w / 2, fy - 86, w, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, fx, fy - 75);
    ctx.restore();
  }
}
