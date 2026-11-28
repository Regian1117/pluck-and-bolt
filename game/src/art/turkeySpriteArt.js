export function drawTurkeySprite(ctx, turkey, breed, camX, timeSec) {
  const sx = turkey.x - camX;
  const groundY = turkey.y;
  const bodyY = groundY - turkey.z;

  if (turkey.hidingIn) {
    ctx.save();
    ctx.translate(turkey.hidingIn.x - camX, turkey.hidingIn.y - 16);
    ctx.fillStyle = '#1E1713';
    ctx.fillRect(-11, -6, 22, 8);
    ctx.fillStyle = '#FFD87A';
    ctx.beginPath();
    ctx.arc(-4, -2, 2.7, 0, Math.PI * 2);
    ctx.arc(4, -2, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1E1713';
    ctx.beginPath();
    ctx.arc(-3.5, -2, 1.3, 0, Math.PI * 2);
    ctx.arc(4.5, -2, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  if (turkey.invulnTimer > 0 && Math.floor(timeSec * 16) % 2 === 0) {
    ctx.save();
    ctx.globalAlpha = 0.55;
  } else {
    ctx.save();
  }

  // Ground shadow
  const shadowScale = Math.max(0.45, 1 - turkey.z / 180);
  ctx.fillStyle = 'rgba(30, 23, 19, 0.28)';
  ctx.beginPath();
  ctx.ellipse(sx, groundY + 12, 24 * shadowScale, 8 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  if (turkey.sprinting || turkey.vaultTimer > 0) {
    ctx.strokeStyle = '#FFD87A';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i += 1) {
      const ly = bodyY - 8 + i * 9;
      ctx.beginPath();
      ctx.moveTo(sx - turkey.facing * 24, ly);
      ctx.lineTo(sx - turkey.facing * (44 + i * 8), ly);
      ctx.stroke();
    }
  }

  ctx.translate(sx, bodyY);
  ctx.scale(turkey.facing * turkey.squashX, turkey.squashY);

  // Legs
  const stride = Math.sin(turkey.stridePhase) * (turkey.grounded ? 7 : 3);
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, 6);
  ctx.lineTo(-4 - stride, 16);
  ctx.moveTo(5, 6);
  ctx.lineTo(5 + stride, 16);
  ctx.stroke();

  // Fanned tail feathers
  const fanColors = ['#B8292F', '#D95D24', '#FFD87A', '#4A6B49', '#D95D24'];
  for (let i = 0; i < fanColors.length; i += 1) {
    const angle = -2.6 + i * 0.28 + Math.sin(timeSec * 7 + i) * 0.04;
    ctx.save();
    ctx.translate(-12, -2);
    ctx.rotate(angle);
    ctx.fillStyle = fanColors[i];
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(14, 0, 14, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Plump inked body
  const plumage = breed ? breed.plumage : '#C85A26';
  const accent = breed ? breed.accent : '#FFD87A';
  ctx.fillStyle = plumage;
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 19, 15, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Breast highlight
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.ellipse(6, 2, 9, 8, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Wing flap
  const flap = turkey.fluttering ? Math.sin(timeSec * 36) * 0.85 - 0.5 : Math.sin(turkey.stridePhase * 1.3) * 0.18;
  ctx.save();
  ctx.translate(-2, -1);
  ctx.rotate(flap);
  ctx.fillStyle = '#6B3E26';
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(-2, 4, 11, 6.5, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Neck & Head
  ctx.fillStyle = plumage;
  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(13, -14, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Red wattle + snood
  ctx.fillStyle = '#B8292F';
  ctx.beginPath();
  ctx.ellipse(16, -6, 3.8, 6.2, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Golden beak
  ctx.fillStyle = '#FFD87A';
  ctx.beginPath();
  ctx.moveTo(20, -15);
  ctx.lineTo(31, -12);
  ctx.lineTo(20, -9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Expressive eye
  ctx.fillStyle = '#F7EEDB';
  ctx.beginPath();
  ctx.arc(16, -16, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1E1713';
  ctx.beginPath();
  ctx.arc(17.4, -16, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawFeatherDecoys(ctx, decoys, camX, aimScreenX, aimScreenY, showReticle) {
  for (const d of decoys) {
    const dx = d.x - camX;
    const dy = d.y - d.z;
    ctx.save();
    ctx.fillStyle = 'rgba(30,23,19,0.22)';
    ctx.beginPath();
    ctx.ellipse(dx, d.y + 8, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (d.landed) {
      ctx.strokeStyle = '#FFD87A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(dx, dy, 18 + Math.sin(d.spin) * 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.translate(dx, dy);
    ctx.rotate(d.spin);
    ctx.fillStyle = d.pepperCloud ? '#B8292F' : '#FFD87A';
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  if (showReticle && Number.isFinite(aimScreenX)) {
    ctx.save();
    ctx.strokeStyle = '#1E1713';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(aimScreenX, aimScreenY, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#FFD87A';
    ctx.beginPath();
    ctx.arc(aimScreenX, aimScreenY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
