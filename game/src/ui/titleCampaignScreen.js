export function renderTitleCampaignScreen(root, model, callbacks) {
  root.className = 'overlay-root interactive';
  const labels = ['1. FARMYARD', '2. BARN', '3. CELLAR', '4. PANTRY', '5. KITCHEN', 'FREEDOM'];
  const kpis = ['5 STAGES', '18 PERKS', '4 BREEDS', '20 FEATS', '3 CRISES', '5 AI STATES'];
  const runs = [
    { name: 'BRAMBLE', pts: Math.max(14850, model.bestScore || 0), r: 'S' },
    { name: 'PIPPIN', pts: 11420, r: 'A' },
    { name: 'HEARTH', pts: 8940, r: 'B' },
  ];
  const breedBtns = model.breeds.map((b) => {
    const ok = model.unlockedBreeds.includes(b.id);
    const on = model.selectedBreed === b.id;
    return `<button type="button" class="breed-card" data-breed="${b.id}" ${ok ? '' : 'disabled'} style="flex:1;padding:6px 4px;border:2.5px solid #23140D;border-radius:8px;background:${on ? '#FFD87A' : ok ? '#F7EEDB' : '#DFD2B8'};opacity:${ok ? '1' : '0.8'};cursor:${ok ? 'pointer' : 'not-allowed'};font-size:11.5px;font-weight:900;">${b.name.toUpperCase()}</button>`;
  }).join('');
  const runsHtml = runs.map((x, i) => `<div class="fx-b" style="font-size:11.5px;font-weight:900;gap:8px;"><span>#${i + 1} ${x.name}</span><span>${x.pts.toLocaleString()} <b style="color:#B8292F;">${x.r}</b></span></div>`).join('');
  const routeHtml = labels.map((l, i) => `<span style="font-size:11px;font-weight:900;color:${i === 5 ? '#4A6B49' : '#23140D'};">${l}</span>`).join(' &rarr; ');

  root.innerHTML = `
    <div class="fc" style="height:100%;justify-content:space-between;padding:12px 16px;">
      <div class="fx-b" style="align-items:flex-start;gap:12px;">
        <div>
          <h1 class="woodblock-hero" style="font-size:clamp(54px,7.2vw,76px);">PLUCK &amp; BOLT</h1>
          <div class="hud-pill" style="display:inline-block;margin-top:6px;background:#23140D;color:#FFD87A;font-size:14px;">ESCAPE FROM HEARTH HOLLOW &middot; "Five rooms to freedom. Zero gravy today."</div>
        </div>
        <div class="storybook-card" style="width:214px;padding:7px 10px;">
          <div style="font-size:11.5px;font-weight:900;color:#B8292F;margin-bottom:3px;">BEST RUNS &middot; FEATS ${Math.max(6, model.unlockedFeatsCount)}/20</div>${runsHtml}
        </div>
      </div>
      <div class="storybook-card fc" style="width:348px;padding:11px 13px;gap:8px;">
        <button id="start-run-btn" type="button" class="storybook-btn primary" style="font-size:17px;padding:9px 16px;width:100%;">START ESCAPE [ENTER]</button>
        <div class="fx" style="gap:6px;">
          <label class="fx" style="font-size:12px;font-weight:900;gap:5px;flex:1;">SEED
            <input id="seed-input" type="number" value="${model.seed}" min="1" max="99999999" style="width:82px;padding:4px 6px;border:2px solid #23140D;border-radius:6px;background:#F7EEDB;font-weight:900;font-size:13px;">
          </label>
          <button id="daily-seed-btn" type="button" class="storybook-btn" style="padding:5px 10px;font-size:12px;">DAILY SEED</button>
        </div>
        <div class="fx" style="gap:5px;">${breedBtns}</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">${kpis.map((k) => `<div class="kpi-tile">${k}</div>`).join('')}</div>
      </div>
      <div class="hud-pill fx-b" style="padding:5px 12px;">
        <div>${routeHtml}</div>
        <span style="font-size:11px;color:#6B3E26;">WASD &middot; SPACE &middot; SHIFT &middot; E &middot; CLICK</span>
      </div>
    </div>`;
  root.querySelectorAll('.breed-card').forEach((b) => b.addEventListener('click', () => callbacks.onSelectBreed(b.dataset.breed)));
  const seedInput = root.querySelector('#seed-input');
  root.querySelector('#daily-seed-btn')?.addEventListener('click', () => callbacks.onUseDailySeed());
  root.querySelector('#start-run-btn')?.addEventListener('click', () => callbacks.onStartRun(Math.max(1, Number(seedInput?.value) || model.seed || 1)));
}
