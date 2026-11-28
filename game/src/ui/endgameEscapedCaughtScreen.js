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
      <div style="display:grid;grid-template-columns:126px 1fr 72px;align-items:center;gap:8px;font-size:13px;font-weight:900;">
        <span>${row.label}</span>
        <div style="height:13px;background:#F7EEDB;border:2px solid #1E1713;border-radius:5px;overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:${row.color};"></div>
        </div>
        <span style="text-align:right;">${row.points.toLocaleString()}</span>
      </div>
    `;
  }).join('');

  const featsHtml = (summary.featNames || []).slice(0, 6).map((name) => `
    <span class="badge-pill" style="background:#FFD87A;font-size:11.5px;font-weight:900;">${name}</span>
  `).join('') || '<span class="badge-pill" style="font-size:11.5px;">SURVIVOR RUNNER</span>';

  const sceneArt = escaped
    ? `<svg viewBox="0 0 180 88" width="180" height="88" aria-hidden="true">
         <rect x="2" y="2" width="176" height="84" rx="10" fill="#F8D89C" stroke="#1E1713" stroke-width="3"/>
         <rect x="2" y="58" width="176" height="28" rx="4" fill="#D9AA72" stroke="#1E1713" stroke-width="2"/>
         <path d="M120 58 V24 A20 20 0 0 1 160 24 V58 Z" fill="#4A6B49" stroke="#1E1713" stroke-width="3"/>
         <circle cx="96" cy="46" r="14" fill="#D95D24" stroke="#1E1713" stroke-width="2.5"/>
         <circle cx="110" cy="34" r="8" fill="#D95D24" stroke="#1E1713" stroke-width="2.5"/>
         <polygon points="118,32 130,35 118,39" fill="#FFD87A" stroke="#1E1713" stroke-width="2"/>
         <rect x="24" y="34" width="18" height="24" rx="4" fill="#3B5C7A" stroke="#1E1713" stroke-width="2.5"/>
         <circle cx="33" cy="24" r="8" fill="#F2C6A0" stroke="#1E1713" stroke-width="2.5"/>
         <ellipse cx="33" cy="17" rx="14" ry="4" fill="#FFD87A" stroke="#1E1713" stroke-width="2"/>
         <text x="12" y="78" font-size="11" font-weight="900" fill="#1E1713">FREE AT FREEDOM GATE!</text>
       </svg>`
    : `<svg viewBox="0 0 180 88" width="180" height="88" aria-hidden="true">
         <rect x="2" y="2" width="176" height="84" rx="10" fill="#EFE0C1" stroke="#1E1713" stroke-width="3"/>
         <rect x="52" y="42" width="76" height="30" rx="8" fill="#C96E36" stroke="#1E1713" stroke-width="3"/>
         <ellipse cx="132" cy="22" rx="22" ry="5" transform="rotate(18 132 22)" fill="#6B3E26" stroke="#1E1713" stroke-width="2.5"/>
         <circle cx="90" cy="32" r="11" fill="#D95D24" stroke="#1E1713" stroke-width="2.5"/>
         <polygon points="101,29 112,32 101,35" fill="#FFD87A" stroke="#1E1713" stroke-width="2"/>
         <text x="20" y="81" font-size="11" font-weight="900" fill="#B8292F">OUT OF THE STOCKPOT!</text>
       </svg>`;

  const altOutcomeCard = escaped
    ? `<div style="background:#EFE0C1;border:2.5px solid #1E1713;border-radius:10px;padding:8px 12px;display:flex;align-items:center;gap:10px;">
         <svg viewBox="0 0 96 54" width="96" height="54" aria-hidden="true">
           <rect x="2" y="2" width="92" height="50" rx="7" fill="#F7EEDB" stroke="#1E1713" stroke-width="2.5"/>
           <rect x="26" y="24" width="44" height="22" rx="6" fill="#C96E36" stroke="#1E1713" stroke-width="2.5"/>
           <circle cx="48" cy="17" r="8" fill="#D95D24" stroke="#1E1713" stroke-width="2"/>
           <polygon points="56,15 64,17 56,19" fill="#FFD87A" stroke="#1E1713" stroke-width="1.5"/>
           <circle cx="15" cy="24" r="6" fill="#F2C6A0" stroke="#1E1713" stroke-width="2"/>
           <rect x="9" y="30" width="12" height="16" rx="3" fill="#3B5C7A" stroke="#1E1713" stroke-width="2"/>
         </svg>
         <div style="flex:1;min-width:0;">
           <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
             <span style="background:#B8292F;color:#F7EEDB;padding:1px 7px;border:2px solid #1E1713;border-radius:5px;font-size:12px;font-weight:900;">CAUGHT!</span>
             <span style="font-size:12px;font-weight:900;color:#1E1713;">ROASTER POT &middot; RESTART [R]</span>
           </div>
           <div style="font-size:12px;font-weight:800;color:#6B3E26;margin-top:3px;">Lose 3 feathers and Jed pots Barnaby — instant RUN AGAIN!</div>
         </div>
       </div>`
    : `<div style="background:#EFE0C1;border:2.5px solid #1E1713;border-radius:10px;padding:8px 12px;display:flex;align-items:center;gap:10px;">
         <div style="flex:1;font-size:12.5px;font-weight:900;color:#4A6B49;">ESCAPED! MODE: REACH 600m FREEDOM GATE FOR S-RANK BONUS!</div>
       </div>`;

  root.innerHTML = `
    <div style="height:100%;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(30,23,19,0.52);">
      <div class="storybook-card" style="width:100%;max-width:936px;padding:16px 24px;display:flex;flex-direction:column;gap:11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;">
          <div style="display:flex;align-items:center;gap:14px;">
            ${sceneArt}
            <div>
              <span style="background:${bannerColor};color:#F7EEDB;padding:3px 10px;border:2px solid #1E1713;border-radius:6px;font-size:12px;font-weight:900;display:inline-block;">
                ${summary.meters}/600m &middot; SEED ${summary.seed} &middot; ${summary.breedName.toUpperCase()}
              </span>
              <h2 class="storybook-title" style="font-size:29px;font-weight:900;margin-top:4px;">${titleText}</h2>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:12px;">
            <div style="text-align:right;">
              <div style="font-size:12px;font-weight:900;color:#6B3E26;">TOTAL SCORE</div>
              <div style="font-size:34px;font-weight:900;line-height:1;color:#1E1713;">${summary.totalScore.toLocaleString()}</div>
            </div>
            <div style="width:60px;height:60px;border-radius:12px;background:#FFD87A;border:3.5px solid #1E1713;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:36px;font-weight:900;box-shadow:3px 3px 0 #1E1713;">
              ${summary.rank}
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1.05fr 1fr;gap:16px;align-items:start;">
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="background:#EFE0C1;border:2.5px solid #1E1713;border-radius:10px;padding:10px 14px;display:flex;flex-direction:column;gap:6px;">
              <div style="font-size:13px;font-weight:900;color:#1E1713;">RECONCILED SCORE LEDGER</div>
              ${rowsHtml}
              <div style="display:grid;grid-template-columns:126px 1fr 72px;align-items:center;gap:8px;font-size:13px;font-weight:900;border-top:2px dashed #1E1713;padding-top:5px;">
                <span>ESCAPE BONUS</span>
                <span></span>
                <span style="text-align:right;">${summary.escapeBonus.toLocaleString()}</span>
              </div>
            </div>
            ${altOutcomeCard}
          </div>

          <div style="display:flex;flex-direction:column;gap:9px;">
            <canvas id="telemetry-chart-canvas" width="390" height="148" style="width:100%;height:auto;border-radius:8px;"></canvas>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">${featsHtml}</div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="font-size:13px;font-weight:900;color:#6B3E26;">
            CLOSE SHAVES: ${summary.telemetry.totalCloseShaves} &middot; VAULTS: ${summary.telemetry.totalVaults} &middot; DECOYS: ${summary.telemetry.totalDecoys}
          </div>
          <div style="display:flex;gap:10px;">
            <button id="end-title-btn" type="button" class="storybook-btn" style="padding:9px 16px;font-size:14px;font-weight:900;">TITLE</button>
            <button id="end-same-seed-btn" type="button" class="storybook-btn" style="padding:9px 16px;font-size:14px;font-weight:900;">SAME SEED</button>
            <button id="end-run-again-btn" type="button" class="storybook-btn primary" style="padding:9px 18px;font-size:14px;font-weight:900;">RUN AGAIN [R]</button>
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
