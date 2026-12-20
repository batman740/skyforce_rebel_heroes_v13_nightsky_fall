/* === SKYFORCE: REBEL HEROES — WEAPON & COSMETIC CRATES SYSTEM === */
import { CosmeticSystem, COSMETIC_CATALOG, rollWeighted } from './cosmetics.js';
import { RewardsUI } from './rewards.js';

export const CRATE_DEFS = [
  {
    id: 'crate_standard',
    name: 'Standard Crate',
    rarity: 'rare',
    cost: 90,
    accent: '#94a3b8',
    glow: 'rgba(148,163,184,0.4)',
    desc: 'Field-issue Rebel Heroes cache containing Common, Rare, and Epic skins across heroes, weapons & lobby gear.',
    odds: { common: 50, rare: 36, epic: 12, legendary: 2, mythic: 0 }
  },
  {
    id: 'crate_premium',
    name: 'Premium Crate',
    rarity: 'epic',
    cost: 220,
    accent: '#38bdf8',
    glow: 'rgba(56,189,248,0.5)',
    desc: 'Forge-encrypted vault featuring upgraded Epic battle outfits, enemy skins & Legendary drops.',
    odds: { common: 0, rare: 52, epic: 34, legendary: 12, mythic: 2 }
  },
  {
    id: 'crate_legendary',
    name: 'Legendary Crate',
    rarity: 'legendary',
    cost: 480,
    accent: '#f5c242',
    glow: 'rgba(245,194,66,0.65)',
    desc: 'Kaelithan vault guaranteeing Epic+ gear with high Legendary odds across heroes, weapons & lobby themes.',
    odds: { common: 0, rare: 0, epic: 48, legendary: 42, mythic: 10 }
  },
  {
    id: 'crate_mythic',
    name: 'Mythic Crate',
    rarity: 'mythic',
    cost: 880,
    accent: '#e879f9',
    glow: 'rgba(232,121,249,0.75)',
    desc: 'Cosmic Ironhold relic housing Mythic weapons, God-Tier hero armors, Dark Dimension & Mythic FX.',
    odds: { common: 0, rare: 0, epic: 20, legendary: 45, mythic: 35 }
  }
];

export const CRATE_MAP = Object.fromEntries(CRATE_DEFS.map(c => [c.id, c]));

let _selectedCrate = CRATE_DEFS[0].id;
let _isOpening = false;
let _crateRaf = 0;

export function buildCratePool(crateId) {
  const crate = CRATE_MAP[crateId] || CRATE_DEFS[0];
  const entries = [];
  Object.entries(crate.odds).forEach(([rarity, tierWeight]) => {
    if (tierWeight <= 0) return;
    const pool = COSMETIC_CATALOG.filter(item => item.rarity === rarity && !item.isDefault);
    if (!pool.length) return;
    const perItemWeight = tierWeight / pool.length;
    pool.forEach(item => entries.push({ item, weight: perItemWeight, tierPct: tierWeight }));
  });
  return entries;
}

export function drawCrateArt(c, crate, tick = 0, shake = 0) {
  c.save();
  const ox = shake ? (Math.random() - 0.5) * shake : 0;
  const oy = shake ? (Math.random() - 0.5) * shake : Math.sin(tick * 0.06) * 2.5;
  c.translate(ox, oy);

  const pulse = 0.6 + 0.4 * Math.sin(tick * 0.08);
  const g = c.createRadialGradient(0, 4, 8, 0, 4, 52);
  g.addColorStop(0, crate.glow); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 4, 52, 0, Math.PI * 2); c.fill();

  c.fillStyle = '#0f172a'; c.strokeStyle = crate.accent; c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(-36, -10); c.lineTo(0, -24); c.lineTo(36, -10);
  c.lineTo(36, 22); c.lineTo(0, 34); c.lineTo(-36, 22);
  c.closePath(); c.fill(); c.stroke();

  c.fillStyle = '#1e293b';
  c.beginPath(); c.moveTo(-34, -10); c.lineTo(0, -22); c.lineTo(34, -10); c.lineTo(0, 3); c.closePath(); c.fill();

  c.strokeStyle = crate.accent; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(0, 3); c.lineTo(0, 34); c.moveTo(-36, -10); c.lineTo(0, 3); c.lineTo(36, -10); c.stroke();

  c.fillStyle = crate.accent; c.globalAlpha = 0.7 + pulse * 0.3;
  c.beginPath(); c.arc(0, 8, 7 + pulse * 1.4, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1; c.strokeStyle = '#fff'; c.lineWidth = 1.4; c.stroke();
  c.restore();
}

export function stopCratesLoop() {
  if (_crateRaf) { cancelAnimationFrame(_crateRaf); _crateRaf = 0; }
}

export const CratesUI = {
  isOpening() { return _isOpening; },

  openCrate(crateId, count = 1) {
    if (_isOpening) return false;
    const crate = CRATE_MAP[crateId];
    if (!crate) return false;
    const totalCost = crate.cost * count;
    if (CosmeticSystem.getCoins() < totalCost) {
      CosmeticSystem.toast(`Need ${totalCost} Kaelithium Coins (${crate.name} ×${count}).`);
      return false;
    }
    if (!CosmeticSystem.spendCoins(totalCost)) return false;

    _isOpening = true;
    const btn1 = document.getElementById('cr-btn-open1'), btn5 = document.getElementById('cr-btn-open5');
    if (btn1) btn1.disabled = true;
    if (btn5) btn5.disabled = true;
    CosmeticSystem.sfx('stretch');

    const pool = buildCratePool(crateId);
    const results = [];
    for (let i = 0; i < count; i++) {
      const picked = rollWeighted(pool);
      const res = CosmeticSystem.grantItem(picked.item.id, crate.name);
      if (res) {
        results.push(res);
        CosmeticSystem.recordCrateHistory({
          crateName: crate.name,
          itemName: res.item.name,
          rarity: res.item.rarity,
          duplicate: res.duplicate,
          refundCoins: res.refundCoins,
          time: res.record.time
        });
      }
    }

    setTimeout(() => {
      _isOpening = false;
      RewardsUI.show(results, { title: `${crate.name.toUpperCase()} OPENED`, onClose: () => this.render() });
    }, 680);
    return true;
  },

  render(containerId = 'scr-crates') {
    const root = document.getElementById(containerId);
    if (!root) return;
    const sub = root.querySelector('#crates-sub'), grid = root.querySelector('#crates-grid');
    const detail = root.querySelector('#crates-detail'), histEl = root.querySelector('#crates-history');
    if (!grid || !detail) return;

    const coins = CosmeticSystem.getCoins();
    if (sub) sub.textContent = `Kaelithium Coins: ${coins.toLocaleString()} · Earned Currency Only · Duplicate Protection Active`;

    grid.innerHTML = '';
    CRATE_DEFS.forEach(cr => {
      const r = CosmeticSystem.getRarity(cr.rarity);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `card clickable chamfer-sm crate-card ${_selectedCrate === cr.id ? 'active-card' : ''}`;
      card.style.borderColor = _selectedCrate === cr.id ? cr.accent : '';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;width:100%;align-items:center;">
          <span class="rarity-tag" style="color:${cr.accent};border-color:${cr.accent}55;">${r.label.toUpperCase()}</span>
          <span class="mono" style="font-size:12px;color:var(--gold2);">${cr.cost} Coins</span>
        </div>
        <img class="crate-thumb" data-crate="${cr.id}" width="120" height="92" alt="" style="object-fit:contain;display:block;margin:0 auto;" />
        <div style="text-align:left;width:100%;">
          <strong style="font-family:var(--fd);font-size:18px;color:#fff;">${cr.name}</strong>
          <div class="sub">${cr.odds.mythic ? `Mythic ${cr.odds.mythic}% · ` : ''}Legendary ${cr.odds.legendary}%</div>
        </div>
      `;
      card.onclick = () => { if (_isOpening) return; CosmeticSystem.sfx('click'); _selectedCrate = cr.id; this.render(containerId); };
      grid.appendChild(card);
    });

    if (!this._crateThumbCache) this._crateThumbCache = new Map();
    if (!this._crateThumbCv && typeof document !== 'undefined') {
      this._crateThumbCv = document.createElement('canvas'); this._crateThumbCv.width = 120; this._crateThumbCv.height = 92;
    }
    root.querySelectorAll('img.crate-thumb').forEach(img => {
      const id = img.dataset.crate;
      let url = this._crateThumbCache.get(id);
      if (!url && this._crateThumbCv) {
        const cr = CRATE_MAP[id];
        if (cr) {
          const c = this._crateThumbCv.getContext('2d'); c.clearRect(0, 0, 120, 92);
          c.save(); c.translate(60, 46); drawCrateArt(c, cr, 12, 0); c.restore();
          url = this._crateThumbCv.toDataURL();
          this._crateThumbCache.set(id, url);
        }
      }
      if (url) img.src = url;
    });

    const sel = CRATE_MAP[_selectedCrate] || CRATE_DEFS[0];
    const pool = buildCratePool(sel.id);
    const featured = pool.filter(p => p.item.rarity === 'mythic' || p.item.rarity === 'legendary' || p.item.rarity === 'epic').slice(0, 6);

    detail.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="rarity-tag" style="color:${sel.accent};border-color:${sel.accent}55;">EARNED COIN CRATE</span>
        <span class="mono" style="font-size:12px;color:var(--gold2);">Balance: ${coins.toLocaleString()}c</span>
      </div>
      <div style="font-family:var(--fd);font-size:26px;font-weight:800;color:${sel.accent};">${sel.name}</div>
      <div class="preview-stage chamfer-sm" style="height:132px;"><canvas id="crate-live-cv" width="240" height="126"></canvas></div>
      <div class="sub" style="line-height:1.45;">${sel.desc}</div>
      <div class="odds-box chamfer-sm">
        <div class="mono" style="font-size:11px;color:var(--gold2);margin-bottom:4px;">DROP PROBABILITIES (TRANSPARENT)</div>
        <div class="odds-row">
          ${Object.entries(sel.odds).filter(([,v]) => v > 0).map(([k,v]) => {
            const rr = CosmeticSystem.getRarity(k);
            return `<span class="mono" style="font-size:11px;color:${rr.color};">${rr.label}: <strong>${v}%</strong></span>`;
          }).join('')}
        </div>
        <div class="sub" style="font-size:10px;margin-top:4px;">Duplicates convert to 25–480 Kaelithium Coins by rarity.</div>
      </div>
      <div>
        <div class="mono" style="font-size:11px;color:var(--muted);margin-bottom:4px;">SAMPLE POOL (${pool.length} ITEMS)</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${featured.map(f => {
            const rr = CosmeticSystem.getRarity(f.item.rarity);
            return `<span class="preview-chip mono" style="border-color:${rr.color}55;color:${rr.color};">${f.item.name}</span>`;
          }).join('')}
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:auto;">
        <button id="cr-btn-open1" class="btn gold" style="flex:1;" ${coins < sel.cost || _isOpening ? 'disabled' : ''}>Open 1 (${sel.cost}c)</button>
        <button id="cr-btn-open5" class="btn violet" style="flex:1;" ${coins < sel.cost * 5 || _isOpening ? 'disabled' : ''}>Open 5 (${sel.cost * 5}c)</button>
      </div>
    `;

    detail.querySelector('#cr-btn-open1').onclick = () => this.openCrate(sel.id, 1);
    detail.querySelector('#cr-btn-open5').onclick = () => this.openCrate(sel.id, 5);

    if (histEl) {
      const hist = CosmeticSystem.getState().crateHistory;
      histEl.innerHTML = hist.length
        ? hist.slice(0, 12).map(h => {
            const rr = CosmeticSystem.getRarity(h.rarity);
            return `<div class="hist-row"><span>${h.itemName} <em style="color:var(--muted);font-style:normal;">(${h.crateName})</em></span><span class="mono" style="color:${rr.color};white-space:nowrap;">${rr.label}${h.duplicate ? ` +${h.refundCoins}c` : ''} · ${h.time}</span></div>`;
          }).join('')
        : `<div class="sub" style="text-align:center;padding:12px;">No crates opened yet. Earn Coins in Campaign, Endless War, or Missions.</div>`;
    }

    stopCratesLoop();
    const mc0 = document.getElementById('crate-live-cv');
    if (mc0) {
      const c0 = mc0.getContext('2d'); c0.clearRect(0, 0, mc0.width, mc0.height);
      c0.save(); c0.translate(mc0.width / 2, mc0.height / 2 + 4); drawCrateArt(c0, sel, 12, _isOpening ? 9 : 0); c0.restore();
    }
    if (document.body?.classList?.contains('gfx-low') && !_isOpening) return;
    let t = 0, skip = 0;
    const tick = () => {
      if (!root.classList.contains('active')) { _crateRaf = 0; return; }
      const mod = _isOpening ? 1 : 3;
      if (++skip % mod === 0) {
        const mainCv = document.getElementById('crate-live-cv');
        if (mainCv) {
          const c = mainCv.getContext('2d'); c.clearRect(0, 0, mainCv.width, mainCv.height);
          c.save(); c.translate(mainCv.width / 2, mainCv.height / 2 + 4); drawCrateArt(c, sel, t, _isOpening ? 9 : 0); c.restore();
        }
        t++;
      }
      _crateRaf = requestAnimationFrame(tick);
    };
    _crateRaf = requestAnimationFrame(tick);
  }
};
