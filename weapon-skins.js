/* === SKYFORCE: REBEL HEROES — WEAPON SKINS COLLECTION & PROCEDURAL ARTWORK === */

export const WEAPON_SKINS = [
  // Standard / Common Skins
  {
    id: 'wp_shield_sidearm',
    category: 'weapon',
    name: 'Sentinel Corps Standard Tactical Pistol',
    heroId: 'umbra',
    rarity: 'common',
    isDefault: true,
    primary: '#64748b',
    secondary: '#1e293b',
    glow: '#94a3b8',
    desc: 'Standard Rebel Heroes Helicarrier sidearm issued to active field agents.',
    source: 'Starter Issue / Standard Crate'
  },
  {
    id: 'wp_kaelith_spear',
    category: 'weapon',
    name: 'Kaelithan Kaelithium Spear',
    heroId: 'windrider',
    rarity: 'rare',
    primary: '#38bdf8',
    secondary: '#475569',
    glow: '#7dd3fc',
    desc: 'Sonic-tipped Dora Milaje spear forged from refined Kaelithan steel.',
    source: 'Standard Crate / Daily Mission'
  },
  {
    id: 'wp_stormhome_runeblade',
    category: 'weapon',
    name: 'Stormborn Runeblade',
    heroId: 'stormbringer',
    rarity: 'rare',
    primary: '#94a3b8',
    secondary: '#1d4ed8',
    glow: '#60a5fa',
    desc: 'Etched Uru short-sword humming with Skybridge runes.',
    source: 'Standard Crate / Premium Crate'
  },
  {
    id: 'wp_quantum_blaster',
    category: 'weapon',
    name: 'Quantum Blaster',
    heroId: 'minuteman',
    rarity: 'epic',
    primary: '#06b6d4',
    secondary: '#334155',
    glow: '#22d3ee',
    desc: 'micro-particle subatomic sidearm surrounded by oscillating micro-rings.',
    source: 'Standard Crate / Premium Crate'
  },
  {
    id: 'wp_panther_claws',
    category: 'weapon',
    name: 'Dusk Stalker Kaelithium Claws',
    heroId: 'night_prowler',
    rarity: 'epic',
    primary: '#a855f7',
    secondary: '#1e293b',
    glow: '#e879f9',
    desc: 'Triple kinetic-charged Kaelithan claw array humming with purple energy.',
    source: 'Premium Crate / Lucky Spin'
  },
  {
    id: 'wp_iron_pulse',
    category: 'weapon',
    name: 'Ember Paladin Pulse Blaster',
    heroId: 'forge_knight',
    rarity: 'legendary',
    primary: '#f5c242',
    secondary: '#dc2626',
    glow: '#38bdf8',
    desc: 'Nanotech Mark-85 gauntlet emitter channeling condensed arc-reactor plasma bolts.',
    source: 'Lucky Spin / Legendary Crate'
  },
  {
    id: 'wp_cap_shield',
    category: 'weapon',
    name: 'Aegis Vanguard Kaelithium Shield',
    heroId: 'liberty_guard',
    rarity: 'legendary',
    primary: '#0e7490',
    secondary: '#f5c242',
    glow: '#67e8f9',
    desc: 'Kaelithan kaelithium disc etched with golden vanguard trim and shock rings.',
    source: 'Lucky Spin / Premium Crate'
  },
  {
    id: 'wp_mischief_frost',
    category: 'weapon',
    name: 'Mirage Fox Frost Weapon',
    heroId: 'mischief',
    rarity: 'legendary',
    primary: '#22d3ee',
    secondary: '#0f766e',
    glow: '#a5f3fc',
    desc: 'Frostreach crystalline frost-spear tipped with an storm-gem flare.',
    source: 'Legendary Crate / Lucky Spin'
  },
  {
    id: 'wp_cosmic_rifle',
    category: 'weapon',
    name: 'Cosmic Energy Rifle',
    heroId: 'star_rogue',
    rarity: 'legendary',
    primary: '#38bdf8',
    secondary: '#f5c242',
    glow: '#67e8f9',
    desc: 'High-output Starlight-forged particle carbine firing stellar ion streams.',
    source: 'Premium Crate / Legendary Crate'
  },
  {
    id: 'wp_stormbringer_hammer',
    category: 'weapon',
    name: 'Tempest Lance',
    heroId: 'stormbringer',
    rarity: 'mythic',
    primary: '#38bdf8',
    secondary: '#94a3b8',
    glow: '#a855f7',
    desc: 'Uru battle-axe forged in Nidavellir heartfire, crackling with Skybridge storm arcs.',
    source: 'Lucky Spin / Mythic Crate'
  },
  {
    id: 'wp_strange_staff',
    category: 'weapon',
    name: 'Rift Warden Mystic Staff',
    heroId: 'mystic_warden',
    rarity: 'mythic',
    primary: '#f59e0b',
    secondary: '#7c3aed',
    glow: '#fde047',
    desc: 'Living Tribunal relic orbiting with rotating Eldritch mandala runes.',
    source: 'Lucky Spin / Mythic Crate'
  },
  {
    id: 'wp_wanda_blades',
    category: 'weapon',
    name: 'Hexweaver Chaos Energy Blades',
    heroId: 'hexweaver',
    rarity: 'mythic',
    primary: '#f43f5e',
    secondary: '#4c0519',
    glow: '#fb7185',
    desc: 'Twin reality-fracturing hex blades woven from pure crimson chaos magic.',
    source: 'Lucky Spin / Mythic Crate'
  },
  {
    id: 'wp_warlord_cannon',
    category: 'weapon',
    name: 'Warlord Energy Cannon',
    heroId: 'starflare',
    rarity: 'mythic',
    primary: '#10b981',
    secondary: '#1f2937',
    glow: '#34d399',
    desc: 'Captured Doomhold Overlord siege cannon pulsing with emerald arcane plasma.',
    source: 'Lucky Spin / Mythic Crate'
  },
  // Limited Event Weapon Skins
  {
    id: 'wp_event_starforge',
    category: 'weapon',
    name: 'Ironhold Starforge Cannon',
    heroId: 'heavy_gear',
    rarity: 'legendary',
    limitedEvent: 'Ironhold Event',
    primary: '#f5c242',
    secondary: '#4c1d95',
    glow: '#fde047',
    desc: 'Limited Ironhold Event relic channeling golden starfire plasma.',
    source: 'Limited Event / Lucky Spin'
  },
  {
    id: 'wp_event_eternity',
    category: 'weapon',
    name: 'Eternity Astral Edge',
    heroId: 'starblade',
    rarity: 'mythic',
    limitedEvent: 'Cosmic Eclipse Event',
    primary: '#e879f9',
    secondary: '#0f172a',
    glow: '#38bdf8',
    desc: 'Limited Event blade forged from starfield reflections of Eternity.',
    source: 'Limited Event / Mythic Crate'
  }
];

export const WEAPON_SKIN_MAP = Object.fromEntries(WEAPON_SKINS.map(w => [w.id, w]));

const RARITY_COLORS = {
  common: '#94a3b8',
  rare: '#38bdf8',
  epic: '#a855f7',
  legendary: '#f5c242',
  mythic: '#e879f9'
};

function poly(c, pts, fill, stroke, lw = 1.4) {
  c.beginPath();
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}

export function drawWeaponArt(c, skinId, tick = 0, scale = 1, showAura = true) {
  const w = WEAPON_SKIN_MAP[skinId];
  if (!w) return;
  const pulse = 0.65 + 0.35 * Math.sin(tick * 0.09);
  c.save();
  c.scale(scale, scale);

  if (showAura) {
    const rCol = RARITY_COLORS[w.rarity] || w.glow;
    const grad = c.createRadialGradient(0, 0, 4, 0, 0, 32);
    grad.addColorStop(0, w.glow + '55');
    grad.addColorStop(0.6, rCol + '22');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = grad;
    c.beginPath();
    c.arc(0, 0, 32, 0, Math.PI * 2);
    c.fill();
  }

  switch (skinId) {
    case 'wp_shield_sidearm': {
      poly(c, [[-18, -5], [14, -5], [18, -1], [18, 3], [-18, 3]], '#475569', '#94a3b8', 1.4);
      poly(c, [[-14, 3], [-18, 15], [-9, 15], [-6, 3]], '#1e293b', '#64748b', 1.2);
      c.fillStyle = '#38bdf8'; c.fillRect(6, -3, 6, 2.5);
      break;
    }
    case 'wp_kaelith_spear': {
      c.save(); c.rotate(-0.35);
      poly(c, [[-2, -16], [2, -16], [2, 26], [-2, 26]], '#334155', '#94a3b8', 1.2);
      poly(c, [[0, -29], [6, -15], [0, -10], [-6, -15]], '#cbd5e1', '#38bdf8', 1.5);
      c.fillStyle = `rgba(56,189,248,${0.5 + pulse * 0.45})`;
      c.beginPath(); c.arc(0, -16, 3.2, 0, Math.PI * 2); c.fill();
      c.restore();
      break;
    }
    case 'wp_stormhome_runeblade': {
      c.save(); c.rotate(-0.28);
      poly(c, [[-3, 6], [3, 6], [2, 24], [-2, 24]], '#78350f', '#f5c242', 1.2);
      poly(c, [[-10, 4], [10, 4], [8, 8], [-8, 8]], '#f5c242', '#0f172a', 1.2);
      poly(c, [[-4, 4], [-3, -24], [0, -30], [3, -24], [4, 4]], '#cbd5e1', '#60a5fa', 1.5);
      c.restore();
      break;
    }
    case 'wp_iron_pulse': {
      poly(c, [[-22, -6], [6, -9], [20, -4], [20, 4], [6, 9], [-22, 6]], '#991b1b', '#f5c242', 1.6);
      poly(c, [[-16, -4], [4, -5], [4, 5], [-16, 4]], '#f5c242', '#0f172a', 1);
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.arc(13, 0, 5.5 + pulse * 1.6, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#e0f2fe'; c.lineWidth = 1.5; c.stroke();
      c.strokeStyle = `rgba(56,189,248,${0.4 + pulse * 0.5})`; c.lineWidth = 2;
      c.beginPath(); c.moveTo(21, -5); c.lineTo(28, -8); c.moveTo(21, 0); c.lineTo(31, 0); c.moveTo(21, 5); c.lineTo(28, 8); c.stroke();
      break;
    }
    case 'wp_stormbringer_hammer': {
      c.save(); c.rotate(-0.5);
      poly(c, [[-2, -22], [2, -22], [2.8, 28], [-2.8, 28]], '#475569', '#0f172a', 1.4);
      poly(c, [[0, -44], [11, -26], [3, -26], [9, -8], [-9, -28], [-1, -28]], '#cbd5e1', '#38bdf8', 1.8);
      c.strokeStyle = `rgba(56,189,248,${0.55 + pulse * 0.45})`; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(0, -38); c.lineTo(4, -28); c.lineTo(-3, -24); c.lineTo(3, -14); c.stroke();
      c.restore();
      break;
    }
    case 'wp_cap_shield': {
      const hex = (r) => Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3 + Math.PI / 6) * r, Math.sin(i * Math.PI / 3 + Math.PI / 6) * r]);
      poly(c, hex(22), '#0e7490', '#f5c242', 1.8);
      poly(c, hex(15), '#0b1230', '#67e8f9', 1.4);
      poly(c, [[0, -8], [7, 0], [0, 8], [-7, 0]], '#f5c242', '#fff7d6', 1.2);
      c.strokeStyle = `rgba(103,232,249,${0.3 + pulse * 0.5})`; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 0, 25, tick * 0.05, tick * 0.05 + Math.PI * 1.1); c.stroke();
      break;
    }
    case 'wp_strange_staff': {
      c.save(); c.rotate(0.25);
      poly(c, [[-2.5, -14], [2.5, -14], [2, 26], [-2, 26]], '#7c2d12', '#f5c242', 1.2);
      c.save(); c.translate(0, -14); c.rotate(tick * 0.04);
      c.strokeStyle = '#f59e0b'; c.lineWidth = 1.7;
      c.beginPath(); c.arc(0, 0, 12, 0, Math.PI * 2); c.stroke();
      c.strokeRect(-7.5, -7.5, 15, 15);
      c.rotate(Math.PI / 4); c.strokeRect(-7.5, -7.5, 15, 15);
      c.fillStyle = '#fde047'; c.beginPath(); c.arc(0, 0, 3.6 + pulse, 0, Math.PI * 2); c.fill();
      c.restore(); c.restore();
      break;
    }
    case 'wp_panther_claws': {
      poly(c, [[-20, -8], [-2, -10], [2, 10], [-20, 8]], '#1e293b', '#a855f7', 1.5);
      for (let i = -1; i <= 1; i++) {
        const y = i * 6.5;
        poly(c, [[0, y - 2], [24 - Math.abs(i) * 3, y], [0, y + 2]], '#e2e8f0', '#a855f7', 1.2);
      }
      c.strokeStyle = `rgba(192,132,252,${0.4 + pulse * 0.6})`; c.lineWidth = 2;
      c.beginPath(); c.arc(-10, 0, 5, 0, Math.PI * 2); c.stroke();
      break;
    }
    case 'wp_wanda_blades': {
      c.save(); c.rotate(-0.2);
      poly(c, [[-24, 4], [-4, -2], [24, -14], [12, 2], [-4, 6]], '#be123c', '#fda4af', 1.4);
      poly(c, [[-20, -4], [0, 2], [22, 14], [6, 8], [-6, 0]], '#9f1239', '#fb7185', 1.3);
      c.fillStyle = `rgba(251,113,133,${0.45 + pulse * 0.45})`;
      c.beginPath(); c.arc(0, 0, 6.5, 0, Math.PI * 2); c.fill();
      c.restore();
      break;
    }
    case 'wp_mischief_frost': {
      c.save(); c.rotate(-0.3);
      poly(c, [[-2, -12], [2, -12], [2, 24], [-2, 24]], '#0f766e', '#22d3ee', 1.2);
      poly(c, [[0, -28], [7, -14], [0, -8], [-7, -14]], '#a5f3fc', '#06b6d4', 1.5);
      c.strokeStyle = '#f5c242'; c.lineWidth = 2.2;
      c.beginPath(); c.arc(0, -11, 10, 0.2, Math.PI - 0.2); c.stroke();
      c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(0, -12, 3.8 + pulse * 0.9, 0, Math.PI * 2); c.fill();
      c.restore();
      break;
    }
    case 'wp_cosmic_rifle': {
      poly(c, [[-25, -5], [14, -7], [24, -2], [24, 3], [12, 6], [-25, 6]], '#1e293b', '#38bdf8', 1.5);
      poly(c, [[-10, 6], [-4, 15], [3, 15], [-2, 6]], '#334155', '#f5c242', 1.2);
      c.fillStyle = '#f5c242'; c.fillRect(-14, -3, 18, 4);
      c.fillStyle = '#67e8f9'; c.beginPath(); c.arc(24, 0, 4 + pulse * 1.4, 0, Math.PI * 2); c.fill();
      break;
    }
    case 'wp_quantum_blaster': {
      poly(c, [[-18, -6], [10, -6], [18, -2], [18, 3], [8, 6], [-18, 6]], '#334155', '#06b6d4', 1.5);
      poly(c, [[-12, 6], [-16, 15], [-8, 15], [-5, 6]], '#1e293b', '#06b6d4', 1.2);
      c.strokeStyle = `rgba(34,211,238,${0.45 + pulse * 0.5})`; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(11, 0, 4, 10, 0, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.ellipse(18, 0, 3, 7, 0, 0, Math.PI * 2); c.stroke();
      break;
    }
    case 'wp_warlord_cannon': {
      poly(c, [[-24, -9], [14, -11], [26, -5], [26, 6], [14, 11], [-24, 9]], '#1f2937', '#10b981', 1.8);
      poly(c, [[-14, -5], [8, -5], [8, 5], [-14, 5]], '#064e3b', '#34d399', 1.2);
      c.fillStyle = `rgba(16,185,129,${0.6 + pulse * 0.4})`;
      c.beginPath(); c.arc(22, 0, 6 + pulse * 1.5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#a7f3d0'; c.lineWidth = 1.6; c.stroke();
      break;
    }
    case 'wp_event_starforge': {
      poly(c, [[-25, -8], [14, -10], [27, -4], [27, 5], [14, 10], [-25, 8]], '#312e81', '#f5c242', 1.7);
      c.fillStyle = `rgba(253,224,71,${0.55 + pulse * 0.45})`;
      c.beginPath(); c.arc(20, 0, 6 + pulse * 1.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f5c242'; c.fillRect(-16, -3, 20, 6);
      break;
    }
    case 'wp_event_eternity': {
      c.save(); c.rotate(-0.22);
      poly(c, [[-22, 2], [-4, -3], [27, -11], [15, 4], [-5, 7]], '#0f172a', '#e879f9', 1.6);
      c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(4, -2, 3.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f5c242'; c.beginPath(); c.arc(14, -5, 2.2, 0, Math.PI * 2); c.fill();
      c.restore();
      break;
    }
  }
  c.restore();
}

let _cs = null;
let _arsenalFilter = 'all';
let _arsenalSort = 'rarity';
let _arsenalSelected = WEAPON_SKINS[0].id;
let _arsenalRaf = 0;

export function bindCosmeticSystem(cs) {
  _cs = cs;
}

export function stopWeaponArsenalLoop() {
  if (_arsenalRaf) {
    cancelAnimationFrame(_arsenalRaf);
    _arsenalRaf = 0;
  }
}

export function renderWeaponArsenal(containerId = 'scr-weapons') {
  if (!_cs) return;
  const root = document.getElementById(containerId);
  if (!root) return;

  const grid = root.querySelector('#wp-grid');
  const detail = root.querySelector('#wp-detail');
  const tabs = root.querySelector('#wp-tabs');
  const sub = root.querySelector('#wp-sub');
  if (!grid || !detail || !tabs) return;

  const unlockedCount = WEAPON_SKINS.filter(w => _cs.isUnlocked(w.id)).length;
  if (sub) {
    sub.textContent = `${unlockedCount}/${WEAPON_SKINS.length} Weapon Skins Collected · Standard, Limited Event & Mythic Arsenal`;
  }

  tabs.innerHTML = '';
  [
    ['all', `All (${WEAPON_SKINS.length})`],
    ['unlocked', `Unlocked (${unlockedCount})`],
    ['common', 'Common'],
    ['rare', 'Rare'],
    ['epic', 'Epic'],
    ['legendary', 'Legendary'],
    ['mythic', 'Mythic'],
    ['event', 'Limited Event']
  ].forEach(([k, label]) => {
    const b = document.createElement('button');
    b.className = `tab ${_arsenalFilter === k ? 'active' : ''}`;
    b.textContent = label;
    b.onclick = () => {
      _cs.sfx('click');
      _arsenalFilter = k;
      renderWeaponArsenal(containerId);
    };
    tabs.appendChild(b);
  });

  const ord = { common: 1, rare: 2, epic: 3, legendary: 4, mythic: 5 };
  const list = WEAPON_SKINS.filter(w => {
    if (_arsenalFilter === 'unlocked') return _cs.isUnlocked(w.id);
    if (_arsenalFilter === 'event') return !!w.limitedEvent;
    if (_arsenalFilter === 'all') return true;
    return w.rarity === _arsenalFilter;
  }).sort((a, b) => (_arsenalSort === 'rarity' ? (ord[b.rarity] - ord[a.rarity]) : a.name.localeCompare(b.name)));

  grid.innerHTML = '';
  list.forEach(w => {
    const un = _cs.isUnlocked(w.id);
    const eq = _cs.getEquipped('weapon') === w.id;
    const isNew = _cs.isNew(w.id);
    const r = _cs.getRarity(w.rarity);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `card clickable chamfer-sm cosmetic-card rarity-${w.rarity} ${eq ? 'active-card' : ''} ${un ? '' : 'locked'}`;
    if (_arsenalSelected === w.id) card.style.outline = `2px solid ${r.color}`;
    card.innerHTML = `
      <div class="cos-card-top">
        <span class="rarity-tag" style="color:${r.color};border-color:${r.color}44;">${w.limitedEvent ? 'EVENT' : r.label}</span>
        ${isNew ? '<span class="new-badge">NEW</span>' : eq ? '<span class="eq-badge">EQUIPPED</span>' : ''}
      </div>
      <img class="wp-thumb" data-skin="${w.id}" width="110" height="72" alt="" style="object-fit:contain;display:block;margin:0 auto;" />
      <div style="text-align:left;width:100%;">
        <strong style="font-family:var(--fd);font-size:15px;display:block;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${w.name}</strong>
        <div class="sub">${un ? 'Unlocked · Ready' : w.source}</div>
      </div>
    `;
    card.onclick = () => {
      _cs.sfx('click');
      _arsenalSelected = w.id;
      _cs.clearNew(w.id);
      renderWeaponArsenal(containerId);
    };
    grid.appendChild(card);
  });

  if (!renderWeaponArsenal._thumbCache) renderWeaponArsenal._thumbCache = new Map();
  if (!renderWeaponArsenal._thumbCv && typeof document !== 'undefined') {
    renderWeaponArsenal._thumbCv = document.createElement('canvas'); renderWeaponArsenal._thumbCv.width = 110; renderWeaponArsenal._thumbCv.height = 72;
  }
  grid.querySelectorAll('img.wp-thumb').forEach(img => {
    const id = img.dataset.skin;
    let url = renderWeaponArsenal._thumbCache.get(id);
    if (!url && renderWeaponArsenal._thumbCv) {
      const c = renderWeaponArsenal._thumbCv.getContext('2d');
      c.clearRect(0, 0, 110, 72);
      c.save(); c.translate(55, 36);
      drawWeaponArt(c, id, 18, 1.12, true);
      c.restore();
      url = renderWeaponArsenal._thumbCv.toDataURL();
      renderWeaponArsenal._thumbCache.set(id, url);
    }
    if (url) img.src = url;
  });

  const sel = WEAPON_SKIN_MAP[_arsenalSelected] || WEAPON_SKINS[0];
  const selUn = _cs.isUnlocked(sel.id);
  const selEq = _cs.getEquipped('weapon') === sel.id;
  const r = _cs.getRarity(sel.rarity);

  detail.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span class="rarity-tag" style="color:${r.color};border-color:${r.color}55;">${r.label.toUpperCase()}${sel.limitedEvent ? ' · EVENT' : ' WEAPON'}</span>
      <span class="mono" style="font-size:11px;color:${selUn ? 'var(--green2)' : 'var(--muted)'};">${selUn ? 'OWNED' : 'LOCKED'}</span>
    </div>
    <div style="font-family:var(--fd);font-size:24px;font-weight:800;color:${r.color};line-height:1.1;">${sel.name}</div>
    <div class="preview-stage chamfer-sm">
      <canvas id="wp-live-preview" width="260" height="148"></canvas>
    </div>
    <div class="sub" style="line-height:1.5;">${sel.desc}</div>
    <div class="mono" style="font-size:11px;color:var(--muted);border-top:1px solid var(--line);padding-top:8px;">
      Acquisition: <strong style="color:var(--txt);">${sel.source}</strong><br/>
      Combat Fairness: <strong style="color:var(--green2);">Cosmetic Visual Only</strong>
    </div>
    <div style="display:flex;gap:8px;margin-top:auto;">
      ${selUn
        ? `<button id="wp-btn-equip" class="btn ${selEq ? '' : 'gold'}" style="flex:1;">${selEq ? 'Unequip Weapon' : 'Equip Weapon'}</button>`
        : `<button id="wp-btn-go-spin" class="btn gold" style="flex:1;">Lucky Spin</button>
           <button id="wp-btn-go-crate" class="btn violet" style="flex:1;">Open Crates</button>`}
    </div>
  `;

  if (selUn) {
    detail.querySelector('#wp-btn-equip').onclick = () => {
      _cs.sfx('upgrade');
      if (selEq) _cs.unequip('weapon');
      else _cs.equip(sel.id);
      renderWeaponArsenal(containerId);
    };
  } else {
    detail.querySelector('#wp-btn-go-spin').onclick = () => { _cs.sfx('click'); _cs.openScreen('spin'); };
    detail.querySelector('#wp-btn-go-crate').onclick = () => { _cs.sfx('click'); _cs.openScreen('crates'); };
  }

  stopWeaponArsenalLoop();
  const drawPv = (t) => {
    const pv = document.getElementById('wp-live-preview');
    if (!pv) return false;
    const c = pv.getContext('2d');
    c.clearRect(0, 0, pv.width, pv.height);
    c.save();
    c.strokeStyle = `${r.color}1e`; c.lineWidth = 1;
    for (let x = 20; x < pv.width; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, pv.height); c.stroke(); }
    for (let y = 20; y < pv.height; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(pv.width, y); c.stroke(); }
    c.translate(pv.width / 2, pv.height / 2 + Math.sin(t * 0.08) * 4);
    c.rotate(Math.sin(t * 0.04) * 0.06);
    drawWeaponArt(c, sel.id, t, 2.05, true);
    c.restore();
    return true;
  };
  drawPv(18);
  if (document.body?.classList?.contains('gfx-low')) return;
  let t = 0, skip = 0;
  const tickPreview = () => {
    if (!root.classList.contains('active')) { _arsenalRaf = 0; return; }
    if (++skip % 3 === 0) {
      if (!drawPv(t)) { _arsenalRaf = 0; return; }
      t++;
    }
    _arsenalRaf = requestAnimationFrame(tickPreview);
  };
  _arsenalRaf = requestAnimationFrame(tickPreview);
}
