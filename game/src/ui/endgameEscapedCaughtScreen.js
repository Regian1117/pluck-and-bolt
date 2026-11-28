import { drawTelemetryChart } from './telemetryChartRenderer.js';
export function renderEndgameScreen(root, s, callbacks) {
  root.className = 'overlay-root interactive';
  const esc = Boolean(s.escaped);
  const maxR = Math.max(100, ...s.stageBreakdown.map((r) => r.points));
  const vBars = s.stageBreakdown.map((r) => {
    const h = Math.max(12, Math.round((r.points / maxR) * 44));
    return `<div class="fc" style="flex:1;align-items:center;gap:2px;"><div style="font-size:10px;font-weight:900;">${r.points.toLocaleString()}</div><div style="width:100%;height:46px;display:flex;align-items:flex-end;"><div style="width:100%;height:${h}px;background:${r.color};border:2px solid #23140D;border-radius:4px 4px 0 0;"></div></div><div style="font-size:9.5px;font-weight:900;color:#6B3E26;">${r.short || r.label}</div></div>`;
  }).join('');
  const featIcon = `<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><polygon points="9,1 11.5,6 17,6.7 13,10.5 14,16 9,13.2 4,16 5,10.5 1,6.7 6.5,6" fill="#FFD87A" stroke="#23140D" stroke-width="1.5"/></svg>`;
  const featsHtml = (s.featNames || []).slice(0, 6).map((n) => `<div class="badge-pill" style="background:#F7EEDB;font-size:10.5px;">${featIcon}<span>${n}</span></div>`).join('');
  const potSvg = `<svg width="56" height="34" viewBox="0 0 64 40" stroke="#23140D" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="56" height="36" rx="6" fill="#EFE0C1"/><rect x="16" y="16" width="32" height="17" rx="5" fill="#C96E36"/><circle cx="32" cy="12" r="6" fill="#D95D24"/><polygon points="38,10 46,12 38,15" fill="#FFD87A"/></svg>`;
  const stats = [
    ['DIST', `${s.meters}m`], ['TIME', `${s.telemetry.elapsedSec}s`], ['FEATHERS', `${s.feathers ?? 2}/${s.maxFeathers ?? 3}`],
    ['CLOSE SHAVES', `${s.telemetry.totalCloseShaves}`], ['VAULTS', `${s.telemetry.totalVaults}`], ['BEST STREAK', `x${s.bestStreak ?? 4}`],
  ].map(([k, v]) => `<div class="stat-tile"><div style="font-size:9.5px;font-weight:900;color:#6B3E26;">${k}</div><div style="font-size:13px;font-weight:900;">${v}</div></div>`).join('');

  root.innerHTML = `
    <div class="fc" style="height:100%;justify-content:space-between;padding:8px 16px;">
      <div class="fc" style="align-items:flex-start;">
        <h1 class="woodblock-hero" style="font-size:clamp(50px,6.4vw,70px);color:${esc ? '#F7EEDB' : '#FFD87A'};">${esc ? 'ESCAPED!' : 'CAUGHT!'}</h1>
        <div class="hud-pill" style="margin-top:4px;background:#23140D;color:#FFD87A;font-size:13px;">${esc ? "Hearth Hollow's serving roasted squash tonight." : 'Out of the frying pan, into the stockpot.'}</div>
      </div>
      <div style="width:100%;max-width:976px;margin:0 auto;display:grid;grid-template-columns:1.03fr 1fr;gap:12px;align-items:stretch;">
        <div class="storybook-card fc" style="padding:10px 12px;gap:7px;justify-content:space-between;">
          <div class="fx-b"><span style="font-size:13px;font-weight:900;">ESCAPE TELEMETRY &middot; 5-STAGE ROUTE</span><span class="badge-pill" style="background:#FFD87A;">${s.meters}/750m</span></div>
          <canvas id="telemetry-chart-canvas" width="440" height="116" style="width:100%;height:auto;border-radius:7px;"></canvas>
          <div class="fc" style="background:#EFE0C1;border:2px solid #23140D;border-radius:8px;padding:6px 9px;gap:4px;">
            <div class="fx-b"><span style="font-size:11.5px;font-weight:900;color:#6B3E26;">RUN LOG</span><span class="badge-pill" style="background:#B8292F;color:#F7EEDB;">CAUGHT! ROASTER POT</span></div>
            <div class="fx" style="gap:8px;">
              ${potSvg}
              <div class="fc" style="flex:1;gap:3px;font-size:11px;font-weight:900;">
                <div class="fx-b" style="color:#B8292F;"><span>#1 CAUGHT &middot; 540m &middot; Potted in roaster by Jed</span><span>9,500</span></div>
                <div class="fx-b" style="color:${esc ? '#4A6B49' : '#B8292F'};"><span>#2 ${esc ? 'ESCAPED!' : 'CAUGHT'} &middot; ${s.meters}m &middot; ${s.breedName.toUpperCase()}</span><span>${s.totalScore.toLocaleString()} ${s.rank}</span></div>
              </div>
            </div>
          </div>
        </div>
        <div class="storybook-card fc" style="padding:10px 12px;gap:6px;justify-content:space-between;">
          <div class="fx-b" style="gap:8px;">
            <div>
              <div style="font-size:11.5px;font-weight:900;color:#6B3E26;">FINAL SCORE &middot; SEED ${s.seed}</div>
              <div style="font-size:32px;font-weight:900;line-height:0.95;color:#B8292F;">${s.totalScore.toLocaleString()}</div>
            </div>
            <div class="hud-pill" style="background:#FFD87A;border-width:3px;padding:4px 12px;text-align:center;">
              <div style="font-size:9.5px;color:#6B3E26;">GRADE</div>
              <div style="font-family:var(--font-display);font-size:26px;line-height:1;">${s.rank}</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">${stats}</div>
          <div style="background:#EFE0C1;border:2px solid #23140D;border-radius:8px;padding:6px 8px;">
            <div class="fx-b" style="font-size:10.5px;font-weight:900;margin-bottom:3px;"><span>5-STAGE LEDGER</span><span>+ BONUS ${s.escapeBonus.toLocaleString()} === ${s.totalScore.toLocaleString()}</span></div>
            <div class="fx" style="gap:6px;align-items:flex-end;">${vBars}</div>
          </div>
          <div>
            <div style="font-size:10.5px;font-weight:900;color:#6B3E26;margin-bottom:3px;">FEATS EARNED (${s.unlockedFeatsCount || (s.featNames || []).length}/20)</div>
            <div class="fx" style="flex-wrap:wrap;gap:4px;">${featsHtml}</div>
          </div>
        </div>
      </div>
      <div class="fx" style="justify-content:center;gap:10px;">
        <button id="end-run-again-btn" type="button" class="storybook-btn primary" style="padding:7px 20px;font-size:14.5px;">RUN AGAIN [R]</button>
        <button id="end-same-seed-btn" type="button" class="storybook-btn" style="padding:7px 16px;font-size:14.5px;">SAME SEED [S]</button>
        <button id="end-title-btn" type="button" class="storybook-btn" style="padding:7px 16px;font-size:14.5px;">TITLE [ESC]</button>
      </div>
    </div>`;
  drawTelemetryChart(root.querySelector('#telemetry-chart-canvas'), s.telemetry, esc);
  root.querySelector('#end-title-btn')?.addEventListener('click', () => callbacks.onTitle());
  root.querySelector('#end-same-seed-btn')?.addEventListener('click', () => callbacks.onSameSeed());
  root.querySelector('#end-run-again-btn')?.addEventListener('click', () => callbacks.onRunAgain());
}
