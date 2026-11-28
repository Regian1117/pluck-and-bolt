export function renderTitleCampaignScreen(root, model, callbacks) {
  root.className = 'overlay-root interactive';
  const breedCards = model.breeds.map((b) => {
    const unlocked = model.unlockedBreeds.includes(b.id);
    const active = model.selectedBreed === b.id;
    return `
      <button type="button" class="breed-card" data-breed="${b.id}" ${unlocked ? '' : 'disabled'}
        style="flex:1;min-width:0;text-align:left;padding:10px 12px;border:3px solid #1E1713;border-radius:10px;
        background:${active ? '#FFD87A' : unlocked ? '#F7EEDB' : '#DFD2B8'};
        opacity:${unlocked ? '1' : '0.8'};cursor:${unlocked ? 'pointer' : 'not-allowed'};
        box-shadow:${active ? '3px 4px 0 #D95D24' : '2px 3px 0 #1E1713'};">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <span style="font-weight:900;font-size:17px;color:#1E1713;">${b.name.toUpperCase()}</span>
          <span style="width:13px;height:13px;border-radius:50%;background:${b.plumage};border:2px solid #1E1713;display:inline-block;"></span>
        </div>
        <div style="font-size:12px;font-weight:900;color:#6B3E26;margin:2px 0;">${unlocked ? b.title : 'LOCKED'}</div>
        <div style="font-size:12.5px;font-weight:800;line-height:1.25;color:#1E1713;">${unlocked ? b.tagline : b.unlockHint}</div>
      </button>
    `;
  }).join('');

  root.innerHTML = `
    <div style="height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:14px 20px;">
      <div class="storybook-card" style="padding:10px 18px;display:flex;flex-direction:column;gap:7px;align-items:center;text-align:center;">
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;flex-wrap:wrap;">
          <span class="badge-pill" style="background:#FFD87A;font-size:13px;font-weight:900;">BEST: ${model.bestScore.toLocaleString()}</span>
          <div>
            <h1 class="storybook-title" style="font-size:34px;font-weight:900;line-height:1.02;color:#1E1713;">PLUCK &amp; BOLT</h1>
            <div style="font-size:15px;font-weight:900;letter-spacing:0.08em;color:#B8292F;">ESCAPE FROM HEARTH HOLLOW</div>
          </div>
          <span class="badge-pill" style="background:#EFE0C1;font-size:13px;font-weight:900;">FEATS ${model.unlockedFeatsCount}/20</span>
        </div>
        <div style="background:#1E1713;color:#FFD87A;padding:5px 16px;border-radius:999px;font-size:13px;font-weight:900;letter-spacing:0.05em;">
          4 STAGES &middot; 18 PERKS &middot; 4 TURKEYS &middot; 20 FEATS &middot; 3 CRISES
        </div>
      </div>

      <div style="flex:1;"></div>

      <div class="storybook-card" style="padding:12px 18px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;gap:10px;">${breedCards}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div style="font-size:12.5px;font-weight:900;color:#1E1713;">
            WASD MOVE &middot; SPACE FLUTTER/VAULT &middot; SHIFT SPRINT &middot; E HIDE &middot; CLICK DECOY
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <label style="font-size:13px;font-weight:900;display:flex;align-items:center;gap:5px;">
              SEED
              <input id="seed-input" type="number" value="${model.seed}" min="1" max="99999999"
                style="width:88px;padding:5px 7px;border:2.5px solid #1E1713;border-radius:6px;background:#F7EEDB;font-weight:900;font-size:14px;">
            </label>
            <button id="daily-seed-btn" type="button" class="storybook-btn" style="padding:7px 12px;font-size:13px;font-weight:900;">DAILY SEED</button>
            <button id="start-run-btn" type="button" class="storybook-btn primary" style="padding:9px 22px;font-size:16px;font-weight:900;">START ESCAPE</button>
          </div>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('.breed-card').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onSelectBreed(btn.dataset.breed));
  });
  const seedInput = root.querySelector('#seed-input');
  root.querySelector('#daily-seed-btn')?.addEventListener('click', () => callbacks.onUseDailySeed());
  root.querySelector('#start-run-btn')?.addEventListener('click', () => {
    const val = Math.max(1, Number(seedInput?.value) || model.seed || 1);
    callbacks.onStartRun(val);
  });
}
