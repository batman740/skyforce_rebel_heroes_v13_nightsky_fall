/* === SKYFORCE: REBEL HEROES — INVENTORY (8 CATEGORIES) & PLAYER COLLECTION PROFILE === */
import { CosmeticSystem, COSMETIC_CATALOG, CATEGORIES, RARITIES, COLLECTION_REWARDS, getItemById } from './cosmetics.js';
import { drawCosmeticIcon } from './rewards.js';

let _cat = 'all';
let _rarity = 'all';
let _equippedOnly = false;
let _sort = 'unlocked';
let _search = '';
let _selectedId = COSMETIC_CATALOG[0]?.id || null;
let _invRaf = 0;
let _invPageSize = 48;
let _thumbCv = null;
const _thumbCache = new Map();

function getInvThumb(item) {
  const cached = _thumbCache.get(item.id);
  if (cached) return cached;
  if (typeof document === 'undefined') return '';
  if (!_thumbCv) { _thumbCv = document.createElement('canvas'); _thumbCv.width = 96; _thumbCv.height = 62; }
  const c = _thumbCv.getContext('2d');
  c.clearRect(0, 0, 96, 62);
  c.save(); c.translate(48, 31); drawCosmeticIcon(c, item, 12, 1.0); c.restore();
  const url = _thumbCv.toDataURL();
  _thumbCache.set(item.id, url);
  return url;
}

export function stopInventoryLoop() {
  if (_invRaf) { cancelAnimationFrame(_invRaf); _invRaf = 0; }
}

export const InventoryUI = {
  setCategory(cat) {
    _cat = cat || 'all';
  },

  render(containerId = 'scr-inventory') {
    const root = document.getElementById(containerId);
    if (!root) return;

    const stats = CosmeticSystem.getCollectionStats();
    const st = CosmeticSystem.getState();
    const profileBox = root.querySelector('#inv-profile-banner');
    const sub = root.querySelector('#inv-sub');
    const catTabs = root.querySelector('#inv-cat-tabs');
    const grid = root.querySelector('#inv-grid');
    const detail = root.querySelector('#inv-detail');
    const searchEl = root.querySelector('#inv-search');
    const rarEl = root.querySelector('#inv-rarity');
    const sortEl = root.querySelector('#inv-sort');
    const eqToggle = root.querySelector('#inv-eq-only');

    if (sub) sub.textContent = `${stats.unlocked}/${stats.total} Cosmetics Collected (${stats.pct}%) · 8 Categories · Strictly Cosmetic`;

    if (profileBox) {
      const eqW = stats.equippedWeapon?.name || 'Standard';
      const eqBg = stats.equippedBg?.name || 'Warlord Fortress';
      const eqTh = stats.equippedTheme?.name || 'Dark Vanguard';
      const frameCol = stats.equippedFrame?.border || '#f5c242';
      profileBox.style.borderColor = frameCol;
      profileBox.style.boxShadow = `0 0 20px ${stats.equippedFrame?.glow || 'rgba(245,194,66,0.2)'}`;
      profileBox.innerHTML = `
        <div class="inv-prof-stat"><span class="mono">SKINS COLLECTED</span><strong>${stats.unlocked} / ${stats.total}</strong></div>
        <div class="inv-prof-stat"><span class="mono">COMPLETION</span><strong style="color:var(--green2);">${stats.pct}%</strong></div>
        <div class="inv-prof-stat"><span class="mono">LEGENDARY</span><strong style="color:#f5c242;">${stats.legendary}</strong></div>
        <div class="inv-prof-stat"><span class="mono">MYTHIC</span><strong style="color:#e879f9;">${stats.mythic}</strong></div>
        <div class="inv-prof-stat" style="min-width:155px;"><span class="mono">EQUIPPED WEAPON</span><strong style="color:var(--cyan2);font-size:15px;">${eqW}</strong></div>
        <div class="inv-prof-stat" style="min-width:165px;"><span class="mono">LOBBY SCENE &amp; THEME</span><strong style="color:var(--txt);font-size:13px;">${eqBg} · ${eqTh}</strong></div>
      `;
    }

    if (searchEl) {
      if (searchEl.value !== _search) searchEl.value = _search;
      searchEl.oninput = (e) => {
        _search = e.target.value;
        clearTimeout(this._searchT);
        this._searchT = setTimeout(() => this.render(containerId), 90);
      };
    }
    if (rarEl) { rarEl.value = _rarity; rarEl.onchange = (e) => { CosmeticSystem.sfx('click'); _rarity = e.target.value; this.render(containerId); }; }
    if (sortEl) { sortEl.value = _sort; sortEl.onchange = (e) => { CosmeticSystem.sfx('click'); _sort = e.target.value; this.render(containerId); }; }
    if (eqToggle) {
      eqToggle.className = `btn sm ${_equippedOnly ? 'gold' : ''}`;
      eqToggle.textContent = `Equipped Only: ${_equippedOnly ? 'ON' : 'OFF'}`;
      eqToggle.onclick = () => { CosmeticSystem.sfx('click'); _equippedOnly = !_equippedOnly; this.render(containerId); };
    }

    if (catTabs) {
      catTabs.innerHTML = '';
      [{ id: 'all', label: `All (${COSMETIC_CATALOG.length})` }, ...CATEGORIES].forEach(cat => {
        const b = document.createElement('button');
        b.className = `tab ${_cat === cat.id ? 'active' : ''}`;
        b.textContent = cat.label;
        b.onclick = () => { CosmeticSystem.sfx('click'); _cat = cat.id; this.render(containerId); };
        catTabs.appendChild(b);
      });
    }

    const q = _search.trim().toLowerCase();
    const list = COSMETIC_CATALOG.filter(item => {
      if (_cat !== 'all' && item.category !== _cat) return false;
      if (_rarity !== 'all' && item.rarity !== _rarity) return false;
      if (_equippedOnly && !CosmeticSystem.isEquipped(item.id)) return false;
      if (q) {
        const heroName = item.heroId ? CosmeticSystem.getHeroName(item.heroId).toLowerCase() : '';
        if (!item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q) && !heroName.includes(q)) return false;
      }
      return true;
    });

    const rarOrder = (r) => (RARITIES[r]?.order || 0);
    const unlockedAt = st.unlockedAt || {};
    list.sort((a, b) => {
      const ua = CosmeticSystem.isUnlocked(a.id) ? 1 : 0, ub = CosmeticSystem.isUnlocked(b.id) ? 1 : 0;
      if (_sort === 'unlocked') return (ub - ua) || (rarOrder(b.rarity) - rarOrder(a.rarity));
      if (_sort === 'rarity') return (rarOrder(b.rarity) - rarOrder(a.rarity)) || (ub - ua);
      if (_sort === 'newest') return ((unlockedAt[b.id] || 0) - (unlockedAt[a.id] || 0)) || (ub - ua);
      return a.name.localeCompare(b.name);
    });

    if (grid) {
      grid.innerHTML = '';
      if (!list.length) {
        grid.innerHTML = `<div class="sub" style="grid-column:1/-1;text-align:center;padding:24px;">No cosmetics match your current filter.</div>`;
      } else {
        const isLow = document.body?.classList?.contains('gfx-low');
        const cap = isLow ? _invPageSize : Math.max(_invPageSize, 120);
        list.slice(0, cap).forEach(item => {
          const un = CosmeticSystem.isUnlocked(item.id), eq = CosmeticSystem.isEquipped(item.id), isNew = CosmeticSystem.isNew(item.id);
          const r = CosmeticSystem.getRarity(item.rarity);
          const card = document.createElement('button');
          card.type = 'button';
          card.className = `card clickable chamfer-sm cosmetic-card rarity-${item.rarity} ${eq ? 'active-card' : ''} ${un ? '' : 'locked'}`;
          if (_selectedId === item.id) card.style.outline = `2px solid ${r.color}`;
          card.innerHTML = `
            <div class="cos-card-top">
              <span class="rarity-tag" style="color:${r.color};border-color:${r.color}44;">${r.label}</span>
              ${isNew ? '<span class="new-badge">NEW</span>' : eq ? '<span class="eq-badge">EQUIPPED</span>' : ''}
            </div>
            <img class="inv-thumb" src="${getInvThumb(item)}" width="96" height="62" alt="" loading="lazy" style="object-fit:contain;display:block;margin:0 auto;" />
            <div style="text-align:left;width:100%;">
              <strong style="font-family:var(--fd);font-size:14px;display:block;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.name}</strong>
              <div class="sub">${item.heroId ? CosmeticSystem.getHeroName(item.heroId) : item.category.toUpperCase()}</div>
            </div>
          `;
          card.onclick = () => { CosmeticSystem.sfx('click'); _selectedId = item.id; CosmeticSystem.clearNew(item.id); this.render(containerId); };
          grid.appendChild(card);
        });
        if (list.length > cap) {
          const more = document.createElement('button');
          more.type = 'button';
          more.className = 'btn sm';
          more.style.cssText = 'grid-column:1/-1;margin-top:4px;';
          more.textContent = `Show More (${list.length - cap} remaining)`;
          more.onclick = () => { _invPageSize += 48; this.render(containerId); };
          grid.appendChild(more);
        }
      }
    }

    const sel = getItemById(_selectedId) || list[0] || COSMETIC_CATALOG[0];
    if (detail && sel) {
      const un = CosmeticSystem.isUnlocked(sel.id), eq = CosmeticSystem.isEquipped(sel.id), r = CosmeticSystem.getRarity(sel.rarity);
      const nextMilestone = COLLECTION_REWARDS.find(m => !st.claimedCollections[m.id]);
      const milestoneReady = nextMilestone && stats.unlocked >= nextMilestone.target;

      detail.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="rarity-tag" style="color:${r.color};border-color:${r.color}55;">${r.label.toUpperCase()} · ${sel.category.toUpperCase()}</span>
          <span class="mono" style="font-size:11px;color:${un ? 'var(--green2)' : 'var(--muted)'};">${un ? 'OWNED' : 'LOCKED'}</span>
        </div>
        <div style="font-family:var(--fd);font-size:23px;font-weight:800;color:${r.color};line-height:1.1;">${sel.name}</div>
        ${sel.heroId ? `<div class="mono" style="font-size:11px;color:var(--cyan2);">Hero: ${CosmeticSystem.getHeroName(sel.heroId)}</div>` : ''}
        <div class="preview-stage chamfer-sm" style="height:118px;"><canvas id="inv-live-preview" width="240" height="114"></canvas></div>
        <div class="sub" style="line-height:1.45;">${sel.desc}</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">Obtainable via: <strong style="color:var(--txt);">${sel.source || 'Lucky Spin / Crates'}</strong></div>
        <div style="display:flex;gap:8px;">
          ${un
            ? `<button id="inv-btn-equip" class="btn ${eq ? '' : 'gold'}" style="flex:1;">${eq ? 'Unequip' : 'Equip Cosmetic'}</button>`
            : `<button id="inv-btn-spin" class="btn gold sm" style="flex:1;">Lucky Spin</button>
               <button id="inv-btn-crate" class="btn violet sm" style="flex:1;">Crates</button>`}
        </div>
        ${nextMilestone ? `
          <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:auto;">
            <div style="display:flex;justify-content:space-between;font-size:11px;" class="mono">
              <span style="color:var(--gold2);">COLLECTION MILESTONE: ${nextMilestone.name}</span>
              <span>${Math.min(stats.unlocked, nextMilestone.target)}/${nextMilestone.target}</span>
            </div>
            <button id="inv-btn-milestone" class="btn sm ${milestoneReady ? 'gold' : ''}" style="width:100%;margin-top:5px;" ${milestoneReady ? '' : 'disabled'}>
              ${milestoneReady ? `Claim +${nextMilestone.coins}c & +${nextMilestone.xp} XP` : `Collect ${nextMilestone.target} Skins for +${nextMilestone.coins}c`}
            </button>
          </div>` : ''}
      `;

      if (un) {
        detail.querySelector('#inv-btn-equip').onclick = () => {
          CosmeticSystem.sfx('upgrade');
          if (eq) CosmeticSystem.unequip(sel.category, sel.heroId || null, sel.slot || null);
          else CosmeticSystem.equip(sel.id);
          this.render(containerId);
        };
      } else {
        detail.querySelector('#inv-btn-spin').onclick = () => { CosmeticSystem.sfx('click'); CosmeticSystem.openScreen('spin'); };
        detail.querySelector('#inv-btn-crate').onclick = () => { CosmeticSystem.sfx('click'); CosmeticSystem.openScreen('crates'); };
      }

      const mb = detail.querySelector('#inv-btn-milestone');
      if (mb && milestoneReady) {
        mb.onclick = () => {
          const claimed = CosmeticSystem.claimCollectionReward(nextMilestone.id);
          if (claimed) {
            CosmeticSystem.sfx('fanfare');
            CosmeticSystem.toast(`Collection Milestone Claimed: +${claimed.coins} Coins!`);
            this.render(containerId);
          }
        };
      }
    }

    stopInventoryLoop();
    const pv0 = document.getElementById('inv-live-preview');
    if (pv0 && sel) {
      const c0 = pv0.getContext('2d'); c0.clearRect(0, 0, pv0.width, pv0.height);
      c0.save(); c0.translate(pv0.width / 2, pv0.height / 2);
      drawCosmeticIcon(c0, sel, 12, 1.85);
      c0.restore();
    }
    if (document.body?.classList?.contains('gfx-low')) return;
    let t = 0, skip = 0;
    const tickPreview = () => {
      const pv = document.getElementById('inv-live-preview');
      if (!pv || !root.classList.contains('active') || !sel) { _invRaf = 0; return; }
      if (++skip % 3 === 0) {
        const c = pv.getContext('2d'); c.clearRect(0, 0, pv.width, pv.height);
        c.save(); c.translate(pv.width / 2, pv.height / 2 + Math.sin(t * 0.08) * 3);
        drawCosmeticIcon(c, sel, t, 1.85);
        c.restore();
        t++;
      }
      _invRaf = requestAnimationFrame(tickPreview);
    };
    _invRaf = requestAnimationFrame(tickPreview);
  }
};
