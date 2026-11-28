export function drawTelemetryChart(canvas, telemetry, escaped = true) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width; const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#F7EEDB'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#23140D'; ctx.lineWidth = 2.5; ctx.strokeRect(1, 1, w - 2, h - 2);

  const pL = 38; const pR = 14; const pT = 20; const pB = 20;
  const pw = w - pL - pR; const ph = h - pT - pB;
  const bands = ['F', 'B', 'C', 'P', 'K'];
  for (let i = 0; i < 5; i += 1) {
    const bx = pL + (pw * i) / 5;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(239,224,193,0.65)' : 'rgba(255,216,122,0.18)';
    ctx.fillRect(bx, pT, pw / 5, ph);
    ctx.fillStyle = '#6B3E26'; ctx.font = '900 9.5px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(bands[i], bx + pw / 10, h - 5);
  }
  ctx.strokeStyle = 'rgba(35,20,13,0.18)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 2; i += 1) {
    const gy = pT + (ph * i) / 2;
    ctx.beginPath(); ctx.moveTo(pL, gy); ctx.lineTo(pL + pw, gy); ctx.stroke();
  }
  ctx.fillStyle = '#23140D'; ctx.font = '900 9.5px "Trebuchet MS", sans-serif'; ctx.textAlign = 'right';
  ctx.fillText('750m', pL - 4, pT + 6); ctx.fillText('375m', pL - 4, pT + ph * 0.5 + 3); ctx.fillText('0m', pL - 4, pT + ph + 3);
  ctx.textAlign = 'left'; ctx.fillStyle = '#4A6B49'; ctx.fillText('ROUTE', pL, 13);
  ctx.fillStyle = '#B8292F'; ctx.fillText('JED DANGER', pL + 48, 13);

  const samples = telemetry?.samples?.length > 1 ? telemetry.samples : [{ t: 0, meters: 0, jedDist: 220 }, { t: 1, meters: 150, jedDist: 160 }];
  ctx.strokeStyle = '#4A6B49'; ctx.lineWidth = 3; ctx.beginPath();
  samples.forEach((s, i) => {
    const x = pL + (i / (samples.length - 1)) * pw;
    const y = pT + ph - Math.min(1, s.meters / 750) * ph;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.strokeStyle = '#B8292F'; ctx.lineWidth = 2.2; ctx.beginPath();
  samples.forEach((s, i) => {
    const x = pL + (i / (samples.length - 1)) * pw;
    const y = pT + ph - Math.max(0, Math.min(1, 1 - s.jedDist / 420)) * ph;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const evs = [
    { idx: Math.min(samples.length - 1, 1), lbl: 'HID', col: '#4A6B49' },
    { idx: Math.min(samples.length - 1, Math.floor(samples.length * 0.55)), lbl: 'CLOSE SHAVE', col: '#FFD87A' },
    { idx: Math.min(samples.length - 1, Math.floor(samples.length * 0.8)), lbl: 'OVEN VAULT', col: '#D95D24' },
    { idx: samples.length - 1, lbl: escaped ? 'ESCAPED!' : 'CAUGHT!', col: escaped ? '#4A6B49' : '#B8292F' },
  ];
  ctx.font = '900 8.5px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  evs.forEach((ev, k) => {
    const s = samples[ev.idx];
    const ex = pL + (ev.idx / (samples.length - 1)) * pw;
    const ey = pT + ph - Math.min(1, s.meters / 750) * ph;
    ctx.fillStyle = ev.col; ctx.strokeStyle = '#23140D'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(ex, ey, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#23140D';
    const tx = Math.max(pL + 26, Math.min(w - 34, ex));
    const ty = k === 3 ? ey + 11 : Math.max(pT + 9, ey - 7);
    ctx.fillText(ev.lbl, tx, ty);
  });
}
