export function drawFarmerSprite(ctx, farmer, camX, timeSec, turkey = null) {
  const fx = farmer.x - camX;
  const fy = farmer.y;
  const lanternX = fx + farmer.facing * 20;
  const lanternY = fy - 14;

  // Lantern vision cone
  ctx.save();
  ctx.translate(lanternX, lanternY);
  ctx.rotate(farmer.lanternAngle);
  const coneGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 300);
  if (farmer.mode === 'CHASE' || farmer.lungeState !== 'IDLE') {
    coneGrad.addColorStop(0, 'rgba(255, 122, 26, 0.34)');
    coneGrad.addColorStop(1, 'rgba(184, 41, 47, 0.02)');
  } else {
    coneGrad.addColorStop(0, 'rgba(255, 216, 122, 0.28)');
    coneGrad.addColorStop(1, 'rgba(255, 216, 122, 0.02)');
  }
  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 300, -0.5, 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Sightline straight from Jed's lantern to Barnaby's center when spotted
  if ((farmer.mode === 'CHASE' || farmer.lungeState !== 'IDLE') && turkey && !turkey.hidingIn) {
    ctx.save();
    ctx.strokeStyle = '#B8292F';
    ctx.lineWidth = 2.8;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(lanternX, lanternY);
    ctx.lineTo(turkey.x - camX, turkey.y - turkey.z - 8);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  ctx.save();
  ctx.fillStyle = 'rgba(30,23,19,0.28)';
  ctx.beginPath();
  ctx.ellipse(fx, fy + 22, 31, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(fx, fy);
  ctx.scale(farmer.facing * 1.25, 1.25);

  const step = Math.sin(farmer.stridePhase) * 9;
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-7, 6);
  ctx.lineTo(-7 - step, 20);
  ctx.moveTo(7, 6);
  ctx.lineTo(7 + step, 20);
  ctx.stroke();

  ctx.fillStyle = '#6B3E26';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(-7 - step, 21, 7, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(7 + step, 21, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Plaid flannel + denim overalls + cream apron
  ctx.fillStyle = '#B8292F';
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(-16, -24, 32, 32, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#3B5C7A';
  ctx.beginPath();
  ctx.roundRect(-14, -12, 28, 21, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F7EEDB';
  ctx.fillRect(-9, -9, 18, 16);
  ctx.strokeRect(-9, -9, 18, 16);

  // Head + bushy beard + straw hat with crimson band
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

  ctx.fillStyle = '#FFD87A';
  ctx.beginPath();
  ctx.ellipse(1, -42, 22, 5.5, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(-10, -54, 22, 12, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#B8292F';
  ctx.fillRect(-10, -46, 22, 4);

  // Brass lantern + raised cleaver
  ctx.fillStyle = '#FFD87A';
  ctx.fillRect(14, -16, 8, 11);
  ctx.strokeRect(14, -16, 8, 11);

  const armRot = farmer.lungeState === 'WINDUP' ? -0.9 : Math.sin(timeSec * 8) * 0.15;
  ctx.save();
  ctx.translate(10, -18);
  ctx.rotate(armRot);
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(18, -16);
  ctx.stroke();
  ctx.fillStyle = '#DDE3E8';
  ctx.beginPath();
  ctx.roundRect(14, -28, 14, 13, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (farmer.stunTimer > 0) {
    for (let i = 0; i < 3; i += 1) {
      const a = timeSec * 7 + (i * Math.PI * 2) / 3;
      ctx.fillStyle = '#FFD87A';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 16, -62 + Math.sin(a) * 5, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();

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
    ctx.roundRect(fx - w / 2, fy - 110, w, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, fx, fy - 99);
    ctx.restore();
  }
}
