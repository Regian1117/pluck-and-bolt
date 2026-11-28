export function renderHideoutShopScreen(root, offer, vm, callbacks) {
  root.className = 'overlay-root interactive';
  const labels = ['FARMYARD', 'BARN', 'CELLAR', 'PANTRY', 'KITCHEN'];
  const routeHtml = labels.map((l, i) => {
    const done = i < offer.stageCompleted;
    const next = i === offer.stageCompleted;
    return `<span class="hud-pill" style="background:${done ? '#4A6B49' : next ? '#FFD87A' : '#EFE0C1'};color:${done ? '#F7EEDB' : '#23140D'};font-size:11px;padding:2px 7px;">${done ? `${l} OK` : next ? `${l} NEXT` : l}</span>`;
  }).join('<span>&rarr;</span>');

  const cardsHtml = offer.choices.map((perk, idx) => {
    const picked = offer.selectedIndex === idx;
    return `
      <button type="button" class="perk-pick-card" data-idx="${idx}"
        style="flex:1;min-width:0;text-align:left;padding:9px 11px;border:3px solid #23140D;border-radius:10px;background:${picked ? '#FFD87A' : '#F7EEDB'};box-shadow:${picked ? '3px 4px 0 #D95D24' : '2px 3px 0 #23140D'};cursor:pointer;">
        <div class="fx-b" style="margin-bottom:3px;">
          <span style="background:#23140D;color:#FFD87A;padding:1px 7px;border-radius:5px;font-size:11px;font-weight:900;">[${idx + 1}] ${perk.category.toUpperCase()}</span>
          ${picked ? '<span style="color:#B8292F;font-weight:900;font-size:11px;">EQUIPPED</span>' : ''}
        </div>
        <div style="font-family:var(--font-display);font-size:18px;font-weight:900;">${perk.name}</div>
        <div style="font-size:15px;font-weight:900;">${summarizePerkHeadline(perk)}</div>
      </button>`;
  }).join('');

  const nextName = labels[offer.nextStageNumber - 1] || 'CELLAR';
  root.innerHTML = `
    <div class="fc" style="height:100%;justify-content:space-between;padding:10px 14px;">
      <div class="fx-b" style="align-items:flex-start;gap:10px;">
        <div class="hud-pill" style="background:#4A6B49;color:#F7EEDB;font-size:12.5px;">HIDDEN! &middot; NOISE: ${vm.noiseLabel || 'QUIET'} &middot; HEARS ${vm.hearingM || '2.4'}m</div>
        <div class="woodblock-hero" style="font-size:clamp(50px,6.4vw,68px);line-height:0.9;">HIDDEN!</div>
        <div class="hud-pill" style="background:#B8292F;color:#F7EEDB;font-size:12.5px;">NEXT CRISIS: ${offer.crisisPreview.title}</div>
      </div>
      <div style="flex:1;"></div>
      <div class="storybook-card fc" style="padding:10px 14px;gap:7px;">
        <div class="fx-b" style="gap:8px;flex-wrap:wrap;">
          <h2 class="storybook-title" style="font-size:21px;font-weight:900;">HIDEOUT REFIT &middot; PICK 1 OF 3 (SCORE ${vm.score.toLocaleString()})</h2>
          <div class="fx" style="gap:4px;">${routeHtml}</div>
        </div>
        <div class="fx" style="gap:10px;">${cardsHtml}</div>
        <div class="fx-b">
          <div style="font-size:12.5px;font-weight:900;color:#6B3E26;">FEATHERS ${vm.feathers}/${vm.maxFeathers} &middot; PERKS OWNED: ${vm.ownedPerksCount}</div>
          <button id="bolt-next-btn" type="button" class="storybook-btn primary" style="font-size:15px;padding:7px 18px;">BOLT TO ${nextName} &rarr;</button>
        </div>
      </div>
    </div>`;
  root.querySelectorAll('.perk-pick-card').forEach((b) => b.addEventListener('click', () => callbacks.onSelectPerk(Number(b.dataset.idx))));
  root.querySelector('#bolt-next-btn')?.addEventListener('click', () => callbacks.onContinue());
}

function summarizePerkHeadline(perk) {
  const m = perk.mod || {};
  if (m.hideBonusSec && !m.decoyCdReducePct) return `+${m.hideBonusSec}s HIDE`;
  if (m.jumpPct && m.sprintBonus) return `+${Math.round(m.jumpPct * 100)}% JUMP`;
  if (m.decoyCdReducePct) return `-${Math.round(m.decoyCdReducePct * 100)}% DECOY`;
  if (m.speedPct) return `+${Math.round(m.speedPct * 100)}% RUN SPEED`;
  if (m.sprintBonus) return `+${Math.round(m.sprintBonus * 100)}% SPRINT`;
  if (m.drainReducePct) return `-${Math.round(m.drainReducePct * 100)}% DRAIN`;
  if (m.regenPct) return `+${Math.round(m.regenPct * 100)}% REGEN`;
  if (m.staminaBonus) return `+${m.staminaBonus} STAMINA`;
  if (m.extraAirFlap) return `+${m.extraAirFlap} AIR FLAP`;
  if (m.extraInvuln) return `+${m.extraInvuln}s SHIELD`;
  if (m.styleMult) return `+${Math.round(m.styleMult * 100)}% STYLE`;
  if (m.healFeather) return `+${m.healFeather} FEATHER`;
  if (m.pepperCloudDecoy) return 'PEPPER DECOY';
  if (m.gravySlide) return 'GRAVY BOOST';
  return perk.category.toUpperCase();
}
