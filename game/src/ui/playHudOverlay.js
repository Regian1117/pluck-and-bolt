export function renderPlayHudOverlay(root, vm, callbacks) {
  root.className = 'hud-root';
  const stageShort = ['FARMYARD', 'BARN', 'PANTRY', 'KITCHEN'][vm.stageIndex] || 'HOLLOW';
  const staminaPct = Math.round(Math.max(0, Math.min(100, vm.staminaRatio * 100)));

  const decisionHtml = vm.decision ? `
    <div class="interactive" style="position:absolute;top:66px;right:14px;width:274px;background:#F7EEDB;border:3px solid #1E1713;border-radius:10px;padding:8px 10px;box-shadow:3px 4px 0 #1E1713;">
      <div style="font-size:12.5px;font-weight:900;color:#B8292F;margin-bottom:5px;">DECISION [1/2]: ${vm.decision.prompt}</div>
      <div style="display:flex;flex-direction:column;gap:5px;">
        <button data-choice="1" class="storybook-btn" style="font-size:12.5px;padding:5px 9px;text-align:left;font-weight:900;color:#1E1713;background:#FFD87A;">[1] ${vm.decision.option1.label}</button>
        <button data-choice="2" class="storybook-btn" style="font-size:12.5px;padding:5px 9px;text-align:left;font-weight:900;color:#1E1713;background:#FF9E57;">[2] ${vm.decision.option2.label}</button>
      </div>
    </div>
  ` : '';

  const crisisLabel = vm.activeCrisis
    ? (vm.activeCrisis.title === 'OVEN PREHEAT 425' ? 'CRISIS: OVEN BLITZ' : `CRISIS: ${vm.activeCrisis.title}`)
    : '';
  const crisisPill = crisisLabel ? `
    <div style="background:#B8292F;color:#F7EEDB;border:2.5px solid #1E1713;border-radius:8px;padding:4px 10px;font-size:13px;font-weight:900;box-shadow:2px 2px 0 #1E1713;">
      ${crisisLabel}
    </div>
  ` : '';

  root.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <div style="background:#FFD87A;border:2.5px solid #1E1713;border-radius:8px;padding:4px 10px;font-size:15px;font-weight:900;color:#1E1713;box-shadow:2px 2px 0 #1E1713;">
          SCORE ${vm.score.toLocaleString()}
        </div>
        <div style="background:#F7EEDB;border:2.5px solid #1E1713;border-radius:8px;padding:4px 10px;font-size:15px;font-weight:900;color:#1E1713;box-shadow:2px 2px 0 #1E1713;">
          ${vm.meters}/600m
        </div>
        <div style="background:#F7EEDB;border:2.5px solid #1E1713;border-radius:8px;padding:4px 10px;font-size:15px;font-weight:900;color:#B8292F;box-shadow:2px 2px 0 #1E1713;">
          FEATHERS ${vm.feathers}/${vm.maxFeathers}
        </div>
        <div style="background:${vm.streak > 1 ? '#D95D24' : '#F7EEDB'};color:${vm.streak > 1 ? '#F7EEDB' : '#1E1713'};border:2.5px solid #1E1713;border-radius:8px;padding:4px 10px;font-size:15px;font-weight:900;box-shadow:2px 2px 0 #1E1713;">
          STREAK x${vm.streak}
        </div>
        ${crisisPill}
      </div>

      <div style="display:flex;align-items:center;gap:8px;">
        <div style="background:#F7EEDB;border:2.5px solid #1E1713;border-radius:8px;padding:4px 8px;display:flex;align-items:center;gap:6px;box-shadow:2px 2px 0 #1E1713;">
          <span style="font-size:12px;font-weight:900;color:#1E1713;">STAMINA</span>
          <div style="width:74px;height:11px;background:#EFE0C1;border:2px solid #1E1713;border-radius:4px;overflow:hidden;">
            <div style="width:${staminaPct}%;height:100%;background:${vm.exhausted ? '#B8292F' : '#4A6B49'};"></div>
          </div>
        </div>
        <button id="hud-mute-btn" type="button" class="storybook-btn interactive" style="padding:4px 10px;font-size:13px;font-weight:900;">
          ${vm.muted ? 'SOUND OFF' : 'SOUND ON'}
        </button>
      </div>
    </div>

    ${decisionHtml}

    <div style="position:absolute;left:14px;right:14px;bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:6px;background:#F7EEDB;border:2.5px solid #1E1713;border-radius:9px;padding:5px 12px;box-shadow:2px 3px 0 #1E1713;font-size:13px;font-weight:900;color:#1E1713;">
      <span style="background:#FFD87A;padding:1px 7px;border:1.5px solid #1E1713;border-radius:5px;">${vm.stageIndex + 1}/4 ${stageShort}</span>
      <span>HIDE [E]${vm.hiding ? ' ACTIVE' : ''}</span>
      <span>DECOY [CLICK]${vm.decoyReady ? ' READY' : ''}</span>
      <span>OVEN VAULT</span>
      <span>KNIFE DODGE</span>
    </div>
  `;

  root.querySelector('#hud-mute-btn')?.addEventListener('click', () => callbacks.onToggleMute());
  root.querySelectorAll('[data-choice]').forEach((btn) => {
    btn.addEventListener('click', () => callbacks.onPickDecision(Number(btn.dataset.choice)));
  });
}
