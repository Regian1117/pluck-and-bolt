export function drawTelemetryChart(canvas, telemetry) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#F7EEDB';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#1E1713';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  const padL = 48;
  const padR = 16;
  const padT = 24;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  ctx.strokeStyle = 'rgba(30,23,19,0.18)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 3; i += 1) {
    const gy = padT + (plotH * i) / 3;
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(padL + plotW, gy);
    ctx.stroke();
  }

  ctx.fillStyle = '#1E1713';
  ctx.font = '900 12px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('600m', padL - 6, padT + 6);
  ctx.fillText('300m', padL - 6, padT + plotH * 0.5 + 4);
  ctx.fillText('0m', padL - 6, padT + plotH + 4);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#4A6B49';
  ctx.fillText('ROUTE', padL, 16);
  ctx.fillStyle = '#B8292F';
  ctx.fillText('JED', padL + 64, 16);

  const samples = telemetry && telemetry.samples && telemetry.samples.length > 1
    ? telemetry.samples
    : [{ t: 0, meters: 0, jedDist: 220 }, { t: 1, meters: 60, jedDist: 160 }];

  ctx.strokeStyle = '#4A6B49';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  samples.forEach((s, i) => {
    const x = padL + (i / (samples.length - 1)) * plotW;
    const y = padT + plotH - Math.min(1, s.meters / 600) * plotH;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.strokeStyle = '#B8292F';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  samples.forEach((s, i) => {
    const x = padL + (i / (samples.length - 1)) * plotW;
    const danger = Math.max(0, Math.min(1, 1 - s.jedDist / 420));
    const y = padT + plotH - danger * plotH;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.fillStyle = '#1E1713';
  ctx.font = '900 12px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${telemetry?.elapsedSec || 0}s RUN`, w - 14, h - 8);
}
