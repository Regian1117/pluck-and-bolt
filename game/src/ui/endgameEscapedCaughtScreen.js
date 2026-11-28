import { drawTelemetryChart } from './telemetryChartRenderer.js';
export function renderEndgameScreen(root, summary, callbacks) {
  root.className = 'overlay-root interactive';
  const escaped = Boolean(summary.escaped);
  const titleText = escaped ? 'ESCAPED HEARTH HOLLOW!' : 'CAUGHT FOR SUNDAY ROAST!';
  const bannerColor = escaped ? '#4A6B49' : '#B8292F';

  const maxRow = Math.max(100, ...summary.stageBreakdown.map((r) => r.points), summary.escapeBonus || 0);
  const rowsHtml = summary.stageBreakdown.map((row) => {
    const pct = Math.round((row.points / maxRow) * 100);
    return `
      <div style="display:grid;grid-template-columns:126px 1fr 68px;align-items:center;gap:8px;font-size:12px;font-weight:900;">
        <span>${row.label}</span>
        <div style="height:12px;background:#EFE0C1;border:2px solid #1E1713;border-radius:5px;overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:${row.color};"></div>
        </div>
        <span style="text-align:right;">${row.points.toLocaleString()}</span>
      </div>
    `;
  }).join('');

  const featsHtml = (summary.featNames || []).slice(0, 6).map((name) => `
    <span class="badge-pill" style="background:#FFD87A;font-size:11px;font-weight:900;">${name}</span>
  `).join('') || '<span class="badge-pill" style="font-size:11px;">SURVIVOR RUNNER</span>';

  const sceneArt = escaped
    ? `<svg viewBox="0 0 110 70" width="110" height="70" aria-hidden="true">
         <rect x="3" y="3" width="104" height="64" rx="10" fill="#FFD87A" stroke="#1E1713" stroke-width="3"/>
         <circle cx="48" cy="36" r="15" fill="#D95D24" stroke="#1E1713" stroke-width="3"/>
         <circle cx="64" cy="24" r="9" fill="#D95D24" stroke="#1E1713" stroke-width="3"/>
         <polygon points="73,22 85,25 73,29" fill="#FFD87A" stroke="#1E1713" stroke-width="2"/>
         <text x="16" y="60" font-size="11" font-weight="900" fill="#1E1713">FREE AT LAST!</text>
       </svg>`
    : `<svg viewBox="0 0 110 70" width="110" height="70" aria-hidden="true">
         <rect x="3" y="3" width="104" height="64" rx="10" fill="#EFE0C1" stroke="#1E1713" stroke-width="3"/>
         <rect x="24" y="32" width="62" height="24" rx="8" fill="#6B3E26" stroke="#1E1713" stroke-width="3"/>
         <circle cx="55" cy="24" r="10" fill="#D95D24" stroke="#1E1713" stroke-width="3"/>
         <text x="15" y="63" font-size="10" font-weight="900" fill="#B8292F">INTO THE POT!</text>
       </svg>`;

  root.innerHTML = `
    <div style="height:100%;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(30,23,19,0.52);">
      <div class="storybook-card" style="width:100%;max-width:920px;padding:16px 20px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <div style="display:flex;align-items:center;gap:12px;">
            ${sceneArt}
            <div>
              <div style="display:inline-block;background:${bannerColor};color:#F7EEDB;padding:2px 10px;border:2px solid #1E1713;border-radius:6px;font-size:12px;font-weight:900;">
                ${summary.meters}/600m &middot; SEED ${summary.seed} &middot; ${summary.breedName.toUpperCase()}
              </div>
              <h2 class="storybook-title" style="font-size:30px;font-weight:900;margin-top:3px;">${titleText}</h2>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:10px;">
            <div style="text-align:right;">
              <div style="font-size:12px;font-weight:900;color:#6B3E26;">TOTAL SCORE</div>
              <div style="font-size:32px;font-weight:900;line-height:1;color:#1E1713;">${summary.totalScore.toLocaleString()}</div>
            </div>
            <div style="width:58px;height:58px;border-radius:12px;background:#FFD87A;border:3.5px solid #1E1713;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:34px;font-weight:900;box-shadow:3px 3px 0 #1E1713;">
              ${summary.rank}
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:14px;align-items:start;">
          <div style="background:#EFE0C1;border:2.5px solid #1E1713;border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:13px;font-weight:900;color:#1E1713;">RECONCILED SCORE LEDGER</div>
            ${rowsHtml}
            <div style="display:grid;grid-template-columns:126px 1fr 68px;align-items:center;gap:8px;font-size:12px;font-weight:900;border-top:2px dashed #1E1713;padding-top:5px;">
              <span>ESCAPE BONUS</span>
              <span></span>
              <span style="text-align:right;">${summary.escapeBonus.toLocaleString()}</span>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            <canvas id="telemetry-chart-canvas" width="380" height="145" style="width:100%;height:auto;border-radius:8px;"></canvas>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">${featsHtml}</div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div style="font-size:12px;font-weight:900;color:#6B3E26;">
            CLOSE SHAVES: ${summary.telemetry.totalCloseShaves} &middot; VAULTS: ${summary.telemetry.totalVaults} &middot; DECOYS: ${summary.telemetry.totalDecoys}
          </div>
          <div style="display:flex;gap:8px;">
            <button id="end-title-btn" type="button" class="storybook-btn">TITLE</button>
            <button id="end-same-seed-btn" type="button" class="storybook-btn">SAME SEED</button>
            <button id="end-run-again-btn" type="button" class="storybook-btn primary">RUN AGAIN [R]</button>
          </div>
        </div>
      </div>
    </div>
  `;

  drawTelemetryChart(root.querySelector('#telemetry-chart-canvas'), summary.telemetry);
  root.querySelector('#end-title-btn')?.addEventListener('click', () => callbacks.onTitle());
  root.querySelector('#end-same-seed-btn')?.addEventListener('click', () => callbacks.onSameSeed());
  root.querySelector('#end-run-again-btn')?.addEventListener('click', () => callbacks.onRunAgain());
}
