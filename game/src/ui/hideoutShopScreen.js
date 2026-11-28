export function renderHideoutShopScreen(root, offer, vm, callbacks) {
  root.className = 'overlay-root interactive';
  const stageLabels = ['FARMYARD', 'BARN', 'PANTRY', 'KITCHEN'];
  const routeHtml = stageLabels.map((label, idx) => {
    const done = idx < offer.stageCompleted;
    const next = idx === offer.stageCompleted;
    const bg = done ? '#4A6B49' : next ? '#FFD87A' : '#EFE0C1';
    const fg = done ? '#F7EEDB' : '#1E1713';
    const tag = done ? `${label} OK` : next ? `${label} NEXT` : label;
    return `<span style="padding:5px 12px;border:2.5px solid #1E1713;border-radius:8px;background:${bg};color:${fg};font-weight:900;font-size:14px;">${tag}</span>`;
  }).join('<span style="font-weight:900;font-size:16px;">&rarr;</span>');

  const cardsHtml = offer.choices.map((perk, idx) => {
    const picked = offer.selectedIndex === idx;
    const headline = summarizePerkHeadline(perk);
    return `
      <button type="button" class="perk-pick-card" data-idx="${idx}"
        style="flex:1;min-width:0;text-align:left;padding:14px;border:3.5px solid #1E1713;border-radius:12px;
        background:${picked ? '#FFD87A' : '#F7EEDB'};box-shadow:${picked ? '4px 5px 0 #D95D24' : '3px 4px 0 #1E1713'};cursor:pointer;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="background:#1E1713;color:#FFD87A;padding:3px 9px;border-radius:6px;font-size:12px;font-weight:900;">[${idx + 1}] ${perk.category.toUpperCase()}</span>
          ${picked ? '<span style="color:#B8292F;font-weight:900;font-size:13px;">EQUIPPED</span>' : ''}
        </div>
        <div style="font-family:var(--font-display);font-size:21px;font-weight:900;color:#1E1713;margin-bottom:6px;">${perk.name}</div>
        <div style="font-size:16px;font-weight:900;color:#B8292F;line-height:1.2;margin-bottom:6px;">${headline}</div>
        <div style="font-size:13px;font-weight:800;line-height:1.3;color:#1E1713;">${perk.desc}</div>
      </button>
    `;
  }).join('');

  const nextName = stageLabels[offer.nextStageNumber - 1] || 'KITCHEN';
  root.innerHTML = `
    <div style="height:100%;display:flex;align-items:center;justify-content:center;padding:20px;
      background:repeating-linear-gradient(90deg, rgba(107,62,38,0.72) 0 88px, rgba(84,47,28,0.76) 88px 92px),
      radial-gradient(circle at 50% 35%, rgba(255,216,122,0.38), rgba(30,23,19,0.72));">
      <div class="storybook-card" style="width:100%;max-width:920px;padding:20px 24px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <div style="font-size:13px;font-weight:900;color:#4A6B49;">STAGE ${offer.stageCompleted} CLEAR &middot; SCORE ${vm.score.toLocaleString()}</div>
            <h2 class="storybook-title" style="font-size:30px;font-weight:900;color:#1E1713;">HIDEOUT REFIT: PICK 1 OF 3</h2>
          </div>
          <div style="background:#B8292F;color:#F7EEDB;border:3px solid #1E1713;border-radius:10px;padding:7px 14px;text-align:right;box-shadow:2px 3px 0 #1E1713;">
            <div style="font-size:11px;font-weight:900;">INCOMING CRISIS</div>
            <div style="font-size:15px;font-weight:900;">${offer.crisisPreview.title}</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:8px;background:#EFE0C1;border:2.5px solid #1E1713;border-radius:10px;">
          ${routeHtml}
        </div>

        <div style="display:flex;gap:14px;">${cardsHtml}</div>

        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:14px;font-weight:900;color:#6B3E26;">FEATHERS ${vm.feathers}/${vm.maxFeathers} &middot; PERKS OWNED: ${vm.ownedPerksCount}</div>
          <button id="bolt-next-btn" type="button" class="storybook-btn primary" style="font-size:18px;padding:10px 24px;font-weight:900;">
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

function summarizePerkHeadline(perk) {
  const m = perk.mod || {};
  const parts = [];
  if (m.speedPct) parts.push(`+${Math.round(m.speedPct * 100)}% RUN SPEED`);
  if (m.sprintBonus) parts.push(`+${Math.round(m.sprintBonus * 100)}% SPRINT`);
  if (m.jumpPct) parts.push(`+${Math.round(m.jumpPct * 100)}% JUMP`);
  if (m.drainReducePct) parts.push(`-${Math.round(m.drainReducePct * 100)}% DRAIN`);
  if (m.regenPct) parts.push(`+${Math.round(m.regenPct * 100)}% REGEN`);
  if (m.staminaBonus) parts.push(`+${m.staminaBonus} STAMINA`);
  if (m.decoyCdReducePct) parts.push(`-${Math.round(m.decoyCdReducePct * 100)}% DECOY CD`);
  if (m.hideBonusSec) parts.push(`+${m.hideBonusSec}s HIDE`);
  if (m.extraAirFlap) parts.push(`+${m.extraAirFlap} AIR FLAP`);
  if (m.extraInvuln) parts.push(`+${m.extraInvuln}s SHIELD`);
  if (m.styleMult) parts.push(`+${Math.round(m.styleMult * 100)}% STYLE`);
  if (m.healFeather) parts.push(`+${m.healFeather} FEATHER`);
  if (m.pepperCloudDecoy) parts.push('PEPPER CLOUD DECOY');
  if (m.gravySlide) parts.push('GRAVY SPEED BOOST');
  return parts.slice(0, 2).join(' · ') || perk.category.toUpperCase();
}
