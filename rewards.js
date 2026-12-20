/* === SKYFORCE: REBEL HEROES — CINEMATIC REWARD REVEAL & UNIVERSAL CANVAS ITEM ARTWORK === */
import { CosmeticSystem, getItemById } from './cosmetics.js';
import { drawWeaponArt } from './weapon-skins.js';

export function drawCosmeticIcon(c, item, tick = 0, scale = 1) {
  if (!item) return;
  if (item.category === 'weapon') {
    drawWeaponArt(c, item.id, tick, scale, true);
    return;
  }

  const r = CosmeticSystem.getRarity(item.rarity);
  const pulse = 0.65 + 0.35 * Math.sin(tick * 0.08);
  c.save();
  c.scale(scale, scale);

  const grad = c.createRadialGradient(0, 0, 3, 0, 0, 30);
  grad.addColorStop(0, (item.color || item.c3 || item.border || item.accent || item.gold || r.color) + '55');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = grad;
  c.beginPath(); c.arc(0, 0, 30, 0, Math.PI * 2); c.fill();

  if (item.category === 'hero' || item.category === 'character') {
    const prim = item.c || '#1d4ed8', trim = item.c2 || '#f5c242', core = item.c3 || '#38bdf8';
    c.beginPath();
    c.moveTo(-14, -10); c.lineTo(14, -10); c.lineTo(10, 14); c.lineTo(0, 19); c.lineTo(-10, 14);
    c.closePath();
    c.fillStyle = prim; c.fill();
    c.strokeStyle = trim; c.lineWidth = 2; c.stroke();
    c.beginPath();
    c.moveTo(-8, -23); c.lineTo(8, -23); c.lineTo(9, -11); c.lineTo(0, -8); c.lineTo(-9, -11);
    c.closePath();
    c.fillStyle = prim; c.fill();
    c.strokeStyle = trim; c.lineWidth = 1.6; c.stroke();
    c.fillStyle = core;
    c.fillRect(-5, -18, 4, 2.5); c.fillRect(1, -18, 4, 2.5);
    c.beginPath(); c.arc(0, 2, 5.2 + pulse * 0.8, 0, Math.PI * 2);
    c.fillStyle = core; c.fill();
    c.strokeStyle = trim; c.lineWidth = 1.5; c.stroke();
  } else if (item.category === 'enemy') {
    // Stylized Warlord armor mask + glowing visor + cloak shoulders
    c.fillStyle = item.cloak || '#064e3b';
    c.beginPath(); c.moveTo(-18, -6); c.lineTo(18, -6); c.lineTo(22, 18); c.lineTo(-22, 18); c.closePath(); c.fill();
    c.fillStyle = item.c || '#334155';
    c.strokeStyle = item.aura || '#64748b'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-11, -20); c.lineTo(11, -20); c.lineTo(13, 6); c.lineTo(0, 14); c.lineTo(-13, 6); c.closePath();
    c.fill(); c.stroke();
    c.fillStyle = item.eye || '#ef4444';
    c.fillRect(-7, -11, 5, 3); c.fillRect(2, -11, 5, 3);
  } else if (item.category === 'background') {
    const g = c.createLinearGradient(0, -18, 0, 18);
    g.addColorStop(0, item.sky?.[0] || '#0f172a');
    g.addColorStop(1, item.sky?.[2] || '#1e293b');
    c.fillStyle = g; c.fillRect(-24, -18, 48, 36);
    c.fillStyle = '#090d16';
    c.fillRect(-20, 0, 10, 18); c.fillRect(-4, -8, 12, 26); c.fillRect(12, -2, 8, 20);
    c.strokeStyle = item.accent || r.color; c.lineWidth = 2; c.strokeRect(-24, -18, 48, 36);
  } else if (item.category === 'theme') {
    c.fillStyle = '#090e1e'; c.fillRect(-22, -18, 44, 36);
    c.strokeStyle = item.gold || '#f5c242'; c.lineWidth = 2.6; c.strokeRect(-22, -18, 44, 36);
    c.fillStyle = item.accent || '#38bdf8'; c.fillRect(-16, -12, 32, 6);
    c.fillStyle = item.gold || '#f5c242'; c.fillRect(-16, 0, 18, 10);
    c.fillStyle = (item.accent || '#38bdf8') + '66'; c.fillRect(6, 0, 10, 10);
  } else if (item.category === 'fx') {
    for (let i = 0; i < 3; i++) {
      const a = tick * 0.05 + i * (Math.PI * 2 / 3);
      c.strokeStyle = i % 2 ? (item.color2 || r.color) : (item.color || r.color);
      c.lineWidth = 2.2;
      c.beginPath(); c.ellipse(0, 0, 20 - i * 4, 10 - i * 2, a, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = item.color2 || '#fff';
    c.beginPath(); c.arc(0, 0, 6 + pulse * 1.5, 0, Math.PI * 2); c.fill();
  } else if (item.category === 'profile') {
    c.strokeStyle = item.border || item.color || r.color;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-14, -20); c.lineTo(20, -20); c.lineTo(20, 14);
    c.lineTo(14, 20); c.lineTo(-20, 20); c.lineTo(-20, -14);
    c.closePath(); c.stroke();
    c.fillStyle = item.color || item.border || r.color;
    c.font = '700 18px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(item.icon || (item.slot === 'title' ? '★' : '❖'), 0, 1);
  } else if (item.category === 'emote') {
    c.fillStyle = (item.color || r.color) + '22';
    c.strokeStyle = item.color || r.color;
    c.lineWidth = 2;
    c.beginPath(); c.arc(0, 0, 20, 0, Math.PI * 2); c.fill(); c.stroke();
    c.font = '700 22px sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff';
    c.fillText(item.symbol || '★', 0, 1);
  }

  c.restore();
}

let _fxRaf = 0;
let _currentOnClose = null;

function stopRevealFx() {
  if (_fxRaf) { cancelAnimationFrame(_fxRaf); _fxRaf = 0; }
}

function ensureOverlay() {
  let el = document.getElementById('scr-reward-reveal');
  if (el) return el;
  const host = document.getElementById('stage') || document.body;
  el = document.createElement('div');
  el.id = 'scr-reward-reveal';
  el.className = 'overlay reward-reveal-overlay';
  el.innerHTML = `<canvas id="rw-fx-cv" width="1280" height="720"></canvas><div id="rw-card" class="reward-card chamfer"></div>`;
  host.appendChild(el);
  return el;
}

function runRevealParticles(highestRarity) {
  stopRevealFx();
  const cv = document.getElementById('rw-fx-cv');
  if (!cv) return;
  const c = cv.getContext('2d');
  const isMythic = highestRarity === 'mythic';
  const isLeg = highestRarity === 'legendary';
  const pCol = isMythic ? ['#e879f9', '#a855f7', '#38bdf8'] : isLeg ? ['#f5c242', '#fde047', '#fb923c'] : ['#38bdf8', '#34d399', '#94a3b8'];

  const particles = Array.from({ length: isMythic ? 72 : isLeg ? 56 : 30 }, () => {
    const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 5.2;
    return { x: 640, y: 360, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 2 + Math.random() * 3.5, col: pCol[Math.floor(Math.random() * pCol.length)], life: 40 + Math.random() * 45 };
  });

  let tick = 0;
  const loop = () => {
    const el = document.getElementById('scr-reward-reveal');
    if (!el || !el.classList.contains('active')) { _fxRaf = 0; return; }
    c.clearRect(0, 0, cv.width, cv.height);

    if (isLeg || isMythic) {
      c.save(); c.translate(640, 320); c.rotate(tick * (isMythic ? 0.015 : 0.009));
      const rays = isMythic ? 14 : 10;
      for (let i = 0; i < rays; i++) {
        c.rotate((Math.PI * 2) / rays);
        const g = c.createLinearGradient(0, 0, 340, 0);
        g.addColorStop(0, isMythic ? 'rgba(232,121,249,0.28)' : 'rgba(245,194,66,0.25)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(340, -24); c.lineTo(340, 24); c.closePath(); c.fill();
      }
      const ringR = 110 + ((tick * 2.2) % 150);
      c.strokeStyle = isMythic ? `rgba(192,132,252,${1 - (ringR - 110) / 150})` : `rgba(245,194,66,${1 - (ringR - 110) / 150})`;
      c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, ringR, 0, Math.PI * 2); c.stroke();
      c.restore();
    }

    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.7;
      if (p.life <= 0) {
        const a = Math.random() * Math.PI * 2, sp = 1.4 + Math.random() * 4.5;
        p.x = 640; p.y = 320; p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp; p.life = 50 + Math.random() * 35;
      }
      c.globalAlpha = Math.max(0, Math.min(1, p.life / 50));
      c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill();
    });
    c.globalAlpha = 1;

    document.querySelectorAll('#rw-card canvas.rw-art').forEach(acv => {
      const it = getItemById(acv.dataset.item);
      if (!it) return;
      const ac = acv.getContext('2d');
      ac.clearRect(0, 0, acv.width, acv.height);
      ac.save(); ac.translate(acv.width / 2, acv.height / 2);
      drawCosmeticIcon(ac, it, tick, acv.width > 120 ? 2.15 : 1.15);
      ac.restore();
    });

    tick++;
    _fxRaf = requestAnimationFrame(loop);
  };
  _fxRaf = requestAnimationFrame(loop);
}

export const RewardsUI = {
  show(results, { title = 'REWARD UNLOCKED', onClose = null } = {}) {
    const list = (Array.isArray(results) ? results : [results]).filter(Boolean);
    if (!list.length) return;
    const el = ensureOverlay();
    const card = el.querySelector('#rw-card');
    _currentOnClose = onClose;

    const order = { common: 1, rare: 2, epic: 3, legendary: 4, mythic: 5 };
    let topRarity = 'common';
    list.forEach(res => {
      if ((order[res.item.rarity] || 1) > (order[topRarity] || 1)) topRarity = res.item.rarity;
    });

    if (topRarity === 'mythic' || topRarity === 'legendary') CosmeticSystem.sfx('fanfare');
    else CosmeticSystem.sfx('upgrade');

    card.className = `reward-card chamfer rarity-${topRarity}`;

    if (list.length === 1) {
      const { item, rarity, duplicate, refundCoins } = list[0];
      const stats = CosmeticSystem.getCollectionStats();
      const isEq = CosmeticSystem.isEquipped(item.id);
      const badgeLabel = item.rarity === 'mythic' ? 'MYTHIC COSMIC RELIC' : item.rarity === 'legendary' ? 'LEGENDARY DROP' : `${rarity.label.toUpperCase()} UNLOCK`;

      card.innerHTML = `
        <div class="rw-banner" style="color:${rarity.color};">${badgeLabel}</div>
        <div style="font-family:var(--fd);font-size:30px;font-weight:800;color:#fff;line-height:1.1;margin-top:4px;">${item.name}</div>
        <div class="mono" style="font-size:11px;color:${rarity.color};margin-top:2px;">${item.category.toUpperCase()} · ${rarity.label.toUpperCase()}</div>
        <div class="rw-stage-box chamfer-sm" style="border-color:${rarity.color}66;box-shadow:0 0 34px ${rarity.glow};">
          <canvas class="rw-art" data-item="${item.id}" width="220" height="150"></canvas>
        </div>
        <div class="sub" style="max-width:440px;margin:0 auto;line-height:1.45;">${item.desc}</div>
        <div class="rw-notif chamfer-sm ${duplicate ? 'dup' : ''}">
          ${duplicate
            ? `Already Owned · Duplicate Protection converted to <strong>+${refundCoins} Kaelithium Coins</strong>`
            : `Added to Collection! (${stats.unlocked}/${stats.total} Cosmetics · ${stats.pct}% Complete)`}
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px;">
          <button id="rw-btn-equip" class="btn ${isEq ? '' : 'gold'}">${isEq ? 'Equipped' : 'Equip Now'}</button>
          <button id="rw-btn-continue" class="btn green">Continue</button>
        </div>
      `;

      const eqBtn = card.querySelector('#rw-btn-equip');
      eqBtn.disabled = isEq;
      eqBtn.onclick = () => {
        CosmeticSystem.sfx('upgrade');
        CosmeticSystem.equip(item.id);
        eqBtn.textContent = 'Equipped ✓';
        eqBtn.disabled = true;
        CosmeticSystem.toast(`Equipped: ${item.name}`);
      };
    } else {
      const topR = CosmeticSystem.getRarity(topRarity);
      const newCount = list.filter(x => !x.duplicate).length;
      const dupCoins = list.reduce((s, x) => s + (x.refundCoins || 0), 0);

      card.innerHTML = `
        <div class="rw-banner" style="color:${topR.color};">${title} · ${list.length} REWARDS</div>
        <div class="sub" style="margin-bottom:8px;">
          <strong style="color:var(--green2);">${newCount} New Unlocked</strong>
          ${dupCoins ? ` · <strong style="color:var(--gold2);">+${dupCoins} Duplicate Coins Refunded</strong>` : ''}
        </div>
        <div class="rw-multi-grid">
          ${list.map(res => {
            const r = res.rarity;
            return `
              <div class="rw-mini-item chamfer-sm" style="border-color:${r.color}66;background:${r.bg};">
                <div style="display:flex;justify-content:space-between;font-size:9px;" class="mono">
                  <span style="color:${r.color};">${r.label.toUpperCase()}</span>
                  <span>${res.duplicate ? `+${res.refundCoins}c` : 'NEW'}</span>
                </div>
                <canvas class="rw-art" data-item="${res.item.id}" width="92" height="62"></canvas>
                <div style="font-family:var(--fd);font-size:13px;font-weight:700;line-height:1.1;color:#fff;">${res.item.name}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:12px;">
          <button id="rw-btn-continue" class="btn gold">Continue</button>
        </div>
      `;
    }

    card.querySelector('#rw-btn-continue').onclick = () => { CosmeticSystem.sfx('click'); this.close(); };
    el.classList.add('active');
    runRevealParticles(topRarity);
  },

  close() {
    stopRevealFx();
    const el = document.getElementById('scr-reward-reveal');
    if (el) el.classList.remove('active');
    const cb = _currentOnClose;
    _currentOnClose = null;
    if (typeof cb === 'function') cb();
  }
};
