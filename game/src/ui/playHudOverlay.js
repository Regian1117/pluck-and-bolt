export function renderPlayHudOverlay(root, vm, callbacks) {
  root.className = 'hud-root';
  const names = ['FARMYARD', 'BARN', 'CELLAR', 'PANTRY', 'KITCHEN'];
  const sCode = ['F', 'B', 'C', 'P', 'K'];
  const bar = (pct, col, w) => `<div style="width:${w}px;height:9px;background:#EFE0C1;border:2px solid #23140D;border-radius:4px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:${col};"></div></div>`;
  const feathers = Array.from({ length: vm.maxFeathers }, (_, i) => `<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><ellipse cx="6" cy="7" rx="4" ry="6" fill="${i < vm.feathers ? '#D95D24' : '#DFD2B8'}" stroke="#23140D" stroke-width="1.6"/></svg>`).join('');
  const jedSvg = `<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="11" r="6" fill="#F2C6A0" stroke="#23140D" stroke-width="1.5"/><path d="M5 12a5 5 0 0 0 10 0" fill="#6B3E26"/><ellipse cx="10" cy="6" rx="9" ry="2.8" fill="#FFD87A" stroke="#23140D" stroke-width="1.5"/></svg>`;
  const aiPills = ['PATROL', 'SUSPICIOUS', 'CHASING', 'SEARCHING', 'CORNERING'].map((s) => `<span style="padding:1px 5px;border-radius:4px;border:1.5px solid #23140D;background:${s === vm.farmerAiState ? '#B8292F' : '#EFE0C1'};color:${s === vm.farmerAiState ? '#F7EEDB' : '#23140D'};font-size:10px;font-weight:900;">${s}</span>`).join('');
  const route = sCode.map((c, i) => `<span style="font-size:10px;font-weight:900;color:${i === vm.stageIndex ? '#B8292F' : i < vm.stageIndex ? '#4A6B49' : '#6B3E26'};">${c}</span>`).join('&rarr;');
  const goalsHtml = (vm.goals || [{ ok: true, text: 'Vault 425F oven' }, { ok: true, text: '2 close shaves' }, { ok: false, text: 'Reach Freedom Door' }])
    .map((g) => `<div style="font-size:10.5px;font-weight:900;color:${g.ok ? '#4A6B49' : '#23140D'};">[${g.ok ? '&check;' : ' '}] ${g.text}</div>`).join('');
  const dec = vm.decision ? `<div class="fc" style="gap:3px;margin-top:4px;"><button data-choice="1" class="storybook-btn" style="font-size:10px;padding:3px 6px;text-align:left;">[1] ${vm.decision.option1.label}</button><button data-choice="2" class="storybook-btn" style="font-size:10px;padding:3px 6px;text-align:left;background:#FF9E57;">[2] ${vm.decision.option2.label}</button></div>` : '';
  const streakBars = Array.from({ length: 5 }, (_, i) => `<div style="flex:1;height:7px;border:1.5px solid #23140D;border-radius:2px;background:${i < vm.streak ? '#D95D24' : '#EFE0C1'};"></div>`).join('');
  const jedBarkBox = vm.jedBark ? `<div class="hud-pill fx" style="position:absolute;left:10px;bottom:34px;gap:6px;padding:4px 9px;font-size:11.5px;">${jedSvg}<span>"${vm.jedBark}"</span></div>` : '';

  root.innerHTML = `
    <div class="fx-b" style="padding:6px 10px;gap:5px;">
      <div class="fx" style="gap:5px;">
        <div class="hud-pill" style="background:#23140D;color:#FFD87A;font-size:12px;">PLUCK &amp; BOLT</div>
        <div class="hud-pill fx" style="gap:5px;font-size:11.5px;"><span>STAGE ${vm.stageIndex + 1}/5 &middot; ${names[vm.stageIndex] || 'KITCHEN'}</span><span>${route}</span></div>
        ${vm.activeCrisis ? `<div class="hud-pill fx" style="background:#B8292F;color:#F7EEDB;gap:5px;font-size:11px;"><span>OVEN ${vm.ovenTempF || 425}&deg;F</span>${bar(86, '#FFD87A', 38)}<span style="font-size:9.5px;color:#FFD87A;">450&deg;F</span></div>` : ''}
      </div>
      <div class="fx" style="gap:5px;">
        <div class="hud-pill" style="font-size:12px;">DIST ${vm.meters}/750m</div>
        <div class="hud-pill" style="background:#FFD87A;font-size:12.5px;">SCORE ${vm.score.toLocaleString()}</div>
        <div class="hud-pill fx" style="gap:3px;font-size:11.5px;">FEATHERS ${feathers} ${vm.feathers}/${vm.maxFeathers}</div>
        <button id="hud-mute-btn" type="button" class="storybook-btn interactive" style="padding:3px 8px;font-size:11.5px;">${vm.muted ? 'SOUND OFF' : 'SOUND ON'}</button>
      </div>
    </div>
    <div class="hud-pill fx" style="position:absolute;top:41px;left:10px;gap:4px;padding:3px 7px;">
      ${jedSvg}<span style="font-size:11px;">FARMER JED</span>${aiPills}<span style="font-size:11px;color:#B8292F;">${vm.farmerDistM}m BEHIND${vm.farmerSeesYou ? ' &middot; HE SEES YOU!' : ''}</span>
    </div>
    <div class="fc" style="position:absolute;top:74px;left:10px;width:166px;gap:5px;">
      <div class="storybook-card" style="padding:5px 8px;">
        <div style="font-size:11px;font-weight:900;color:#B8292F;margin-bottom:2px;">STAGE GOALS ${vm.goalsDone || 2}/3</div>${goalsHtml}
      </div>
      <div class="hud-pill fc" style="gap:3px;padding:4px 8px;">
        <div class="fx-b" style="font-size:11px;"><span>STREAK</span><span style="color:#B8292F;">x${vm.streak}</span></div>
        <div class="fx" style="gap:3px;">${streakBars}</div>
      </div>
    </div>
    <div class="fc" style="position:absolute;top:41px;right:10px;width:222px;gap:5px;">
      <div class="interactive storybook-card" style="padding:5px 8px;">
        <div style="background:#FFD87A;border:2px solid #23140D;border-radius:5px;padding:1px 6px;font-size:12.5px;font-weight:900;color:#23140D;margin-bottom:3px;">WAYS OUT</div>
        <div style="font-size:10.5px;font-weight:900;line-height:1.35;">
          <div>[SPACE] FLUTTER OVEN &middot; SAFE</div>
          <div>[E] HIDE UNDER TABLE &middot; 85%</div>
          <div>[CLICK] DECOY &middot; ${vm.decoyCount} LEFT</div>
          <div>[1/2] BONUS RISK</div>
        </div>${dec}
      </div>
      <div class="hud-pill" style="font-size:10.5px;padding:4px 7px;">
        <div style="color:#6B3E26;">PERKS ${vm.perksCount || 0}/18</div>
        <div style="color:#23140D;">${(vm.activePerkNames || ['Greased Feathers', 'Barrel Dweller']).join(' &middot; ')}</div>
      </div>
    </div>
    ${jedBarkBox}
    <div class="hud-pill fx" style="position:absolute;right:10px;bottom:34px;gap:8px;padding:4px 9px;font-size:11px;">
      <div class="fx" style="gap:4px;"><span>STAMINA</span>${bar(Math.round(Math.max(0, Math.min(100, vm.staminaRatio * 100))), vm.exhausted ? '#B8292F' : '#4A6B49', 52)}</div>
      <div class="fx" style="gap:4px;"><span>NOISE: ${vm.noiseLabel} (HEARS ${vm.hearingM || '3.2'}m)</span>${bar(Math.round(Math.max(8, Math.min(100, vm.noiseLevel || 20))), vm.noiseLabel === 'LOUD' ? '#B8292F' : '#4A6B49', 40)}</div>
      <span>DECOY x${vm.decoyCount}</span>
    </div>
    <div class="hud-pill fx-b" style="position:absolute;left:10px;right:10px;bottom:6px;padding:3px 10px;font-size:11px;">
      <span>WASD MOVE &middot; SHIFT SPRINT &middot; SPACE FLUTTER &middot; E HIDE &middot; CLICK DECOY &middot; 1/2 CHOICE &middot; M MUTE</span>
      <span style="color:#4A6B49;">OPEN CHASE ARENA</span>
    </div>`;
  root.querySelector('#hud-mute-btn')?.addEventListener('click', () => callbacks.onToggleMute());
  root.querySelectorAll('[data-choice]').forEach((b) => b.addEventListener('click', () => callbacks.onPickDecision(Number(b.dataset.choice))));
}
