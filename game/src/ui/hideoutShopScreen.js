export function renderHideoutShopScreen(root, offer, viewModel, callbacks) {
  root.className = 'overlay-root interactive'; const v = viewModel;
  const labels = ['FARM', 'BARN', 'CELLAR', 'PANTRY', 'KITCHEN'];
  const route = labels.map((l, i) => `<span style="color:${i < offer.stageCompleted ? '#8CC98A' : i === offer.stageCompleted ? '#FFD87A' : '#9B826D'};">${l}${i < offer.stageCompleted ? '&#10003;' : ''}</span>`).join(' &rarr; ');
  const cards = offer.choices.map((p, idx) => { const on = offer.selectedIndex === idx; return `<button type="button" class="pcard perk-pick-card" data-idx="${idx}" style="background:${on ? '#FFD87A' : '#F7EEDB'};box-shadow:${on ? '2px 3px 0 #D95D24' : '1px 2px 0 #1E1713'};"><div class="fx-b b" style="font-size:10px;"><span>[${idx + 1}] ${p.category.toUpperCase()}</span>${on ? '<b style="color:#B8292F;">PICKED</b>' : ''}</div><div class="b" style="font-family:var(--font-display);font-size:15px;color:#1E1713;">${p.name} &middot; <span style="color:#B8292F;">${head(p)}</span></div></button>`; }).join('');
  const nextName = labels[offer.nextStageNumber - 1] || 'CELLAR';
  root.innerHTML = `<div class="fc" style="height:100%;justify-content:space-between;padding:8px 12px 0;"><div class="fx-b" style="gap:10px;"><div class="hud-pill" style="background:#4A6B49;color:#F7EEDB;font-size:12px;">HIDDEN 92% SAFE &middot; NOISE: ${v.noiseLabel || 'QUIET'} (${v.hearingM || '2.4'}m)</div><div class="hud-pill" style="background:#B8292F;color:#F7EEDB;font-size:12px;">NEXT CRISIS: ${offer.crisisPreview.title}</div></div><div class="walnut-foot fc" style="max-height:124px;padding:6px 12px;gap:5px;"><div class="fx-b b" style="font-size:11.5px;"><span style="color:#FFD87A;font-family:var(--font-display);font-size:15px;">HIDEOUT REFIT &middot; PICK 1 OF 3 (SCORE ${v.score.toLocaleString()})</span><span style="font-size:10px;">${route}</span></div><div class="fx" style="gap:8px;">${cards}</div><div class="fx-b b" style="font-size:11px;"><span style="color:#EFE0C1;">FEATHERS ${v.feathers}/${v.maxFeathers} &middot; PERKS OWNED: ${v.ownedPerksCount}</span><button id="bolt-next-btn" type="button" class="storybook-btn primary" style="font-size:13px;padding:4px 14px;">BOLT TO ${nextName} &rarr;</button></div></div></div>`;
  root.querySelectorAll('.perk-pick-card').forEach((b) => b.addEventListener('click', () => callbacks.onSelectPerk(Number(b.dataset.idx))));
  root.querySelector('#bolt-next-btn')?.addEventListener('click', () => callbacks.onContinue());
}
function head(p) {
  const m = p.mod || {};
  if (m.hideBonusSec && !m.decoyCdReducePct) return `+${m.hideBonusSec}s HIDE`;
  if (m.jumpPct && m.sprintBonus) return `+${Math.round(m.jumpPct * 100)}% JUMP`;
  if (m.decoyCdReducePct) return `-${Math.round(m.decoyCdReducePct * 100)}% DECOY`;
  if (m.speedPct) return `+${Math.round(m.speedPct * 100)}% SPEED`;
  if (m.sprintBonus) return `+${Math.round(m.sprintBonus * 100)}% SPRINT`;
  if (m.drainReducePct) return `-${Math.round(m.drainReducePct * 100)}% DRAIN`;
  if (m.regenPct) return `+${Math.round(m.regenPct * 100)}% REGEN`;
  if (m.staminaBonus) return `+${m.staminaBonus} STAM`;
  if (m.extraAirFlap) return `+${m.extraAirFlap} FLAP`;
  if (m.extraInvuln) return `+${m.extraInvuln}s SHIELD`;
  if (m.styleMult) return `+${Math.round(m.styleMult * 100)}% STYLE`;
  if (m.healFeather) return `+${m.healFeather} FEATHER`;
  return m.pepperCloudDecoy ? 'PEPPER DECOY' : m.gravySlide ? 'GRAVY BOOST' : p.category.toUpperCase();
}
