export function renderHideoutShopScreen(root, offer, vm, callbacks) {
  root.className = 'overlay-root interactive';
  const stageLabels = ['FARMYARD', 'BARN', 'PANTRY', 'KITCHEN'];
  const routeHtml = stageLabels.map((label, idx) => {
    const done = idx < offer.stageCompleted;
    const next = idx === offer.stageCompleted;
    const bg = done ? '#4A6B49' : next ? '#FFD87A' : '#EFE0C1';
    const fg = done ? '#F7EEDB' : '#1E1713';
    const tag = done ? `${label} OK` : next ? `${label} NEXT` : label;
    return `<span style="padding:4px 10px;border:2.5px solid #1E1713;border-radius:8px;background:${bg};color:${fg};font-weight:900;font-size:13px;">${tag}</span>`;
  }).join('<span style="font-weight:900;font-size:15px;">&rarr;</span>');

  const cardsHtml = offer.choices.map((perk, idx) => {
    const picked = offer.selectedIndex === idx;
    return `
      <button type="button" class="perk-pick-card" data-idx="${idx}"
        style="flex:1;min-width:0;text-align:left;padding:12px;border:3px solid #1E1713;border-radius:11px;
        background:${picked ? '#FFD87A' : '#F7EEDB'};box-shadow:${picked ? '4px 5px 0 #D95D24' : '3px 4px 0 #1E1713'};cursor:pointer;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="background:#1E1713;color:#FFD87A;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:900;">[${idx + 1}] ${perk.category.toUpperCase()}</span>
          ${picked ? '<span style="color:#B8292F;font-weight:900;font-size:12px;">EQUIPPED</span>' : ''}
        </div>
        <div style="font-family:var(--font-display);font-size:18px;font-weight:900;color:#1E1713;margin-bottom:5px;">${perk.name}</div>
        <div style="font-size:13px;font-weight:700;line-height:1.35;color:#1E1713;">${perk.desc}</div>
      </button>
    `;
  }).join('');

  const nextName = stageLabels[offer.nextStageNumber - 1] || 'KITCHEN';
  root.innerHTML = `
    <div style="height:100%;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(30,23,19,0.45);">
      <div class="storybook-card" style="width:100%;max-width:900px;padding:18px 22px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <div style="font-size:12px;font-weight:900;color:#4A6B49;">STAGE ${offer.stageCompleted} CLEAR &middot; SCORE ${vm.score.toLocaleString()}</div>
            <h2 class="storybook-title" style="font-size:28px;font-weight:900;">HIDEOUT REFIT: PICK 1 OF 3 PERKS</h2>
          </div>
          <div style="background:#B8292F;color:#F7EEDB;border:2.5px solid #1E1713;border-radius:9px;padding:6px 12px;text-align:right;">
            <div style="font-size:11px;font-weight:900;">INCOMING CRISIS</div>
            <div style="font-size:14px;font-weight:900;">${offer.crisisPreview.title}</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:6px;background:#EFE0C1;border:2px solid #1E1713;border-radius:10px;">
          ${routeHtml}
        </div>

        <div style="display:flex;gap:12px;">${cardsHtml}</div>

        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:13px;font-weight:800;color:#6B3E26;">FEATHERS ${vm.feathers}/${vm.maxFeathers} &middot; PERKS OWNED: ${vm.ownedPerksCount}</div>
          <button id="bolt-next-btn" type="button" class="storybook-btn primary" style="font-size:17px;padding:10px 22px;font-weight:900;">
            BOLT TO ${nextName} &rarr;
          </button>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('.perk-pick-card').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onSelectPerk(Number(btn.dataset.idx)));
  });
  root.querySelector('#bolt-next-btn')?.addEventListener('click', () => callbacks.onContinue());
}
