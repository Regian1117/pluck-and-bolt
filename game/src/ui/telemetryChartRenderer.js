export function drawTelemetryChart(canvas, telemetry, escaped = true) {
  if (!canvas?.getContext) return;
  const ctx = canvas.getContext('2d'); const w = canvas.width; const h = canvas.height;
  ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#F7EEDB'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.5; ctx.strokeRect(1, 1, w - 2, h - 2);
  const pL = 38; const pT = 20; const pw = w - 52; const ph = h - 40;
  ['F', 'B', 'C', 'P', 'K'].forEach((b, i) => {
    const bx = pL + (pw * i) / 5; ctx.fillStyle = i % 2 === 0 ? 'rgba(239,224,193,0.65)' : 'rgba(255,216,122,0.18)';
    ctx.fillRect(bx, pT, pw / 5, ph); ctx.fillStyle = '#6B3E26'; ctx.font = '900 9.5px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(b, bx + pw / 10, h - 5);
  });
  ctx.strokeStyle = 'rgba(35,20,13,0.18)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 2; i += 1) { const gy = pT + (ph * i) / 2; ctx.beginPath(); ctx.moveTo(pL, gy); ctx.lineTo(pL + pw, gy); ctx.stroke(); }
  ctx.fillStyle = '#23140D'; ctx.font = '900 9.5px "Trebuchet MS", sans-serif'; ctx.textAlign = 'right';
  ctx.fillText('750m', pL - 4, pT + 6); ctx.fillText('375m', pL - 4, pT + ph * 0.5 + 3); ctx.fillText('0m', pL - 4, pT + ph + 3);
  ctx.textAlign = 'left'; ctx.fillStyle = '#4A6B49'; ctx.fillText('ROUTE', pL, 13); ctx.fillStyle = '#B8292F'; ctx.fillText('JED DANGER', pL + 48, 13);

  const smp = telemetry?.samples?.length > 1 ? telemetry.samples : [{ t: 0, meters: 0, jedDist: 220 }, { t: 1, meters: 150, jedDist: 160 }];
  plot(ctx, smp, pL, pT, pw, ph, '#4A6B49', 3, (s) => Math.min(1, s.meters / 750));
  plot(ctx, smp, pL, pT, pw, ph, '#B8292F', 2.2, (s) => Math.max(0, Math.min(1, 1 - s.jedDist / 420)));
  const evs = [[1, 'HID', '#4A6B49'], [Math.floor(smp.length * 0.55), 'CLOSE SHAVE', '#FFD87A'], [Math.floor(smp.length * 0.8), 'OVEN VAULT', '#D95D24'], [smp.length - 1, escaped ? 'ESCAPED!' : 'CAUGHT!', escaped ? '#4A6B49' : '#B8292F']];
  ctx.font = '900 8.5px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  evs.forEach(([rawI, lbl, col], k) => {
    const idx = Math.min(smp.length - 1, rawI); const ex = pL + (idx / (smp.length - 1)) * pw; const ey = pT + ph - Math.min(1, smp[idx].meters / 750) * ph;
    ctx.fillStyle = col; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ex, ey, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#23140D'; ctx.fillText(lbl, Math.max(pL + 26, Math.min(w - 34, ex)), k === 3 ? ey + 11 : Math.max(pT + 9, ey - 7));
  });
}
function plot(ctx, smp, pL, pT, pw, ph, col, lw, fn) {
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
  smp.forEach((s, i) => { const x = pL + (i / (smp.length - 1)) * pw; const y = pT + ph - fn(s) * ph; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.stroke();
}
