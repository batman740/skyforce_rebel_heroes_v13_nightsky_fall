/* === SKYFORCE: REBEL HEROES — ANIMATED 12-SLOT LUCKY SPIN WHEEL === */
import { CosmeticSystem, getItemById, rollWeighted } from './cosmetics.js';
import { RewardsUI, drawCosmeticIcon } from './rewards.js';

export const SPIN_COST_1 = 100;
export const SPIN_COST_10 = 900;

/**
 * 12-slot wheel spanning Hero Skins, Weapon Skins, Enemy Skins, Lobby Backgrounds,
 * Lobby Themes, Emotes, Special Effects, and Profile Cosmetics.
 */
export const SPIN_SLOTS = [
  { itemId: 'wp_stormbringer_hammer',     weight: 1.5,  short: 'Tempest Lance' },
  { itemId: 'hskin_umbra_snow',   weight: 16.0, short: 'Arctic Viper' },
  { itemId: 'wp_iron_pulse',         weight: 4.5,  short: 'Pulse' },
  { itemId: 'bg_kaelith',               weight: 11.0, short: 'Kaelith BG' },
  { itemId: 'wp_panther_claws',         weight: 8.5,  short: 'Shadow Claws' },
  { itemId: 'eskin_robot_cyber',        weight: 15.0, short: 'Cyber Robot' },
  { itemId: 'hskin_forge_knight_mythic',    weight: 1.2,  short: 'Mythic Forge' },
  { itemId: 'fx_arc_trail',             weight: 15.0, short: 'Arc Trail' },
  { itemId: 'wp_cap_shield',            weight: 4.0,  short: 'Kael. Shield' },
  { itemId: 'theme_cosmic',             weight: 9.0,  short: 'Cosmic Theme' },
  { itemId: 'wp_wanda_blades',          weight: 1.3,  short: 'Chaos Blades' },
  { itemId: 'eskin_boss_emperor',       weight: 3.0,  short: 'God Warlord Skin' }
];

export function getSpinProbabilities(slots = SPIN_SLOTS) {
  const total = slots.reduce((s, x) => s + x.weight, 0);
  return slots.map((slot, idx) => {
    const item = getItemById(slot.itemId);
    const pct = total > 0 ? (slot.weight / total) * 100 : 0;
    return { index: idx, slot, item, pct };
  });
}

let _wheelAngle = 0;
let _isSpinning = false;
let _spinRaf = 0;
let _idleTick = 0;

export function stopLuckySpinLoop() {
  if (_spinRaf) { cancelAnimationFrame(_spinRaf); _spinRaf = 0; }
}

function drawWheel(cv, angle, highlightSlot = -1, tick = 0) {
  if (!cv) return;
  const c = cv.getContext('2d');
  const w = cv.width, h = cv.height, cx = w / 2, cy = h / 2, R = Math.min(cx, cy) - 22;
  const n = SPIN_SLOTS.length, slice = (Math.PI * 2) / n;

  c.clearRect(0, 0, w, h);

  const bezelGrad = c.createRadialGradient(cx, cy, R - 8, cx, cy, R + 18);
  bezelGrad.addColorStop(0, 'rgba(245,194,66,0.28)');
  bezelGrad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = bezelGrad;
  c.beginPath(); c.arc(cx, cy, R + 18, 0, Math.PI * 2); c.fill();

  c.save(); c.translate(cx, cy); c.rotate(angle);

  for (let i = 0; i < n; i++) {
    const slot = SPIN_SLOTS[i], item = getItemById(slot.itemId);
    const rar = CosmeticSystem.getRarity(item?.rarity || 'common');
    const a0 = i * slice - slice / 2 - Math.PI / 2, a1 = a0 + slice;

    c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, a0, a1); c.closePath();
    const isHigh = item?.rarity === 'legendary' || item?.rarity === 'mythic';
    const sg = c.createRadialGradient(0, 0, 26, 0, 0, R);
    sg.addColorStop(0, '#0b1022');
    sg.addColorStop(0.75, i % 2 ? '#121b38' : '#0f1630');
    sg.addColorStop(1, isHigh ? rar.color + '44' : rar.color + '22');
    c.fillStyle = sg; c.fill();

    if (highlightSlot === i) { c.fillStyle = rar.color + '44'; c.fill(); }
    c.strokeStyle = isHigh ? rar.color : 'rgba(148,163,184,0.32)';
    c.lineWidth = isHigh ? 2 : 1.2; c.stroke();

    c.beginPath(); c.arc(0, 0, R - 4, a0 + 0.03, a1 - 0.03);
    c.strokeStyle = rar.color; c.lineWidth = isHigh ? 5 : 3; c.stroke();

    const mid = a0 + slice / 2;
    c.save(); c.rotate(mid + Math.PI / 2); c.translate(0, -R * 0.63);
    if (item) drawCosmeticIcon(c, item, tick + i * 7, 0.72);
    c.fillStyle = isHigh ? rar.color : '#e2e8f0';
    c.font = '700 10px "Barlow Condensed", sans-serif'; c.textAlign = 'center';
    c.fillText(slot.short.toUpperCase(), 0, 28);
    c.restore();
  }

  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n;
    c.fillStyle = (i + Math.floor(tick / 8)) % 2 === 0 ? '#f5c242' : '#38bdf8';
    c.beginPath(); c.arc(Math.cos(a) * (R + 6), Math.sin(a) * (R + 6), 2.8, 0, Math.PI * 2); c.fill();
  }
  c.restore();

  c.strokeStyle = '#f5c242'; c.lineWidth = 3;
  c.beginPath(); c.arc(cx, cy, R + 1, 0, Math.PI * 2); c.stroke();

  c.fillStyle = '#090e1e'; c.beginPath(); c.arc(cx, cy, 42, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#f5c242'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#f5c242'; c.font = '800 14px "Barlow Condensed", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('WARFRONT', cx, cy - 6);
  c.fillStyle = '#38bdf8'; c.font = '700 11px monospace'; c.fillText('SPIN', cx, cy + 10);

  c.save(); c.translate(cx, cy - R - 10);
  c.fillStyle = '#f5c242'; c.strokeStyle = '#090e1e'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, 22); c.lineTo(-12, -2); c.lineTo(12, -2); c.closePath(); c.fill(); c.stroke();
  c.restore();
}

export const LuckySpinUI = {
  isSpinning() { return _isSpinning; },

  spin(count = 1, useFree = false) {
    if (_isSpinning) return false;
    const freeAvail = CosmeticSystem.canUseFreeDailySpin();
    if (useFree) {
      if (!freeAvail) { CosmeticSystem.toast('Daily free spin already claimed today.'); return false; }
      CosmeticSystem.markFreeDailySpinUsed();
    } else {
      const cost = count === 10 ? SPIN_COST_10 : SPIN_COST_1;
      if (CosmeticSystem.getCoins() < cost) { CosmeticSystem.toast(`Need ${cost} Kaelithium Coins for ${count}x Spin.`); return false; }
      if (!CosmeticSystem.spendCoins(cost)) return false;
    }

    _isSpinning = true;
    this.updateSpinButtons();

    const weightedPool = SPIN_SLOTS.map((slot, idx) => ({ idx, slot, weight: slot.weight }));
    const picks = Array.from({ length: count }, () => rollWeighted(weightedPool));

    const order = { common: 1, rare: 2, epic: 3, legendary: 4, mythic: 5 };
    let showcasePick = picks[0];
    picks.forEach(p => {
      const rNew = getItemById(p.slot.itemId)?.rarity || 'common';
      const rCur = getItemById(showcasePick.slot.itemId)?.rarity || 'common';
      if ((order[rNew] || 1) >= (order[rCur] || 1)) showcasePick = p;
    });

    const n = SPIN_SLOTS.length, slice = (Math.PI * 2) / n;
    const targetMod = ((-showcasePick.idx * slice) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const curMod = ((_wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let delta = targetMod - curMod;
    if (delta <= 0) delta += Math.PI * 2;
    const jitter = (Math.random() - 0.5) * (slice * 0.45);
    const extraTurns = (5 + Math.floor(Math.random() * 2)) * Math.PI * 2;
    const startAngle = _wheelAngle, totalDelta = extraTurns + delta + jitter, duration = 3400, startTime = performance.now();
    let lastSliceIdx = -1;

    const animateSpin = (now) => {
      const p = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - p, 4);
      _wheelAngle = startAngle + totalDelta * ease;

      const curSlice = Math.floor(((_wheelAngle % (Math.PI * 2)) + Math.PI * 2) / slice);
      if (curSlice !== lastSliceIdx) {
        lastSliceIdx = curSlice;
        if (p < 0.96) CosmeticSystem.sfx('click');
      }

      const cv = document.getElementById('spin-wheel-cv');
      if (cv) drawWheel(cv, _wheelAngle, p > 0.92 ? showcasePick.idx : -1, _idleTick++);

      if (p < 1) {
        _spinRaf = requestAnimationFrame(animateSpin);
      } else {
        _wheelAngle = startAngle + totalDelta;
        CosmeticSystem.sfx('lock');
        const results = picks.map(pk => {
          const res = CosmeticSystem.grantItem(pk.slot.itemId, useFree ? 'Daily Free Spin' : `Lucky Spin (${count}x)`);
          if (res) {
            CosmeticSystem.recordSpinHistory({
              itemName: res.item.name, rarity: res.item.rarity, duplicate: res.duplicate,
              refundCoins: res.refundCoins, mode: useFree ? 'FREE' : `${count}x`, time: res.record.time
            });
          }
          return res;
        }).filter(Boolean);

        setTimeout(() => {
          _isSpinning = false;
          RewardsUI.show(results, { title: count > 1 ? '10X LUCKY SPIN COMPLETE' : 'LUCKY SPIN REWARD', onClose: () => this.render() });
        }, 320);
      }
    };

    stopLuckySpinLoop();
    _spinRaf = requestAnimationFrame(animateSpin);
    return true;
  },

  updateSpinButtons() {
    const coins = CosmeticSystem.getCoins(), freeAvail = CosmeticSystem.canUseFreeDailySpin();
    const bf = document.getElementById('spin-btn-free'), b1 = document.getElementById('spin-btn-1'), b10 = document.getElementById('spin-btn-10');
    if (bf) { bf.disabled = _isSpinning || !freeAvail; bf.textContent = freeAvail ? 'Daily Free Spin (Ready!)' : 'Daily Free Spin (Used)'; }
    if (b1) b1.disabled = _isSpinning || coins < SPIN_COST_1;
    if (b10) b10.disabled = _isSpinning || coins < SPIN_COST_10;
  },

  render(containerId = 'scr-spin') {
    const root = document.getElementById(containerId);
    if (!root) return;
    const coins = CosmeticSystem.getCoins(), freeAvail = CosmeticSystem.canUseFreeDailySpin();
    const sub = root.querySelector('#spin-sub');
    if (sub) sub.textContent = `Balance: ${coins.toLocaleString()} Kaelithium Coins · ${freeAvail ? 'Daily Free Spin Ready!' : 'Daily Free Spin Claimed Today'}`;

    const oddsBox = root.querySelector('#spin-odds-list');
    if (oddsBox) {
      oddsBox.innerHTML = getSpinProbabilities().map(p => {
        const rr = CosmeticSystem.getRarity(p.item?.rarity || 'common'), owned = CosmeticSystem.isUnlocked(p.slot.itemId);
        return `<div class="hist-row"><span style="color:${rr.color};font-weight:700;">${p.item?.name || p.slot.short} ${owned ? '<em style="color:var(--green2);font-style:normal;font-size:10px;">(OWNED)</em>' : ''}</span><span class="mono" style="color:var(--txt);white-space:nowrap;">${rr.label} · ${p.pct.toFixed(1)}%</span></div>`;
      }).join('');
    }

    const histBox = root.querySelector('#spin-history');
    if (histBox) {
      const hist = CosmeticSystem.getState().spinHistory;
      histBox.innerHTML = hist.length
        ? hist.slice(0, 14).map(h => {
            const rr = CosmeticSystem.getRarity(h.rarity);
            return `<div class="hist-row"><span>[${h.mode}] ${h.itemName}</span><span class="mono" style="color:${rr.color};white-space:nowrap;">${rr.label}${h.duplicate ? ` +${h.refundCoins}c` : ''} · ${h.time}</span></div>`;
          }).join('')
        : `<div class="sub" style="text-align:center;padding:12px;">Spin the Rebel Heroes Wheel to unlock Mythic & Legendary cosmetics.</div>`;
    }

    const bf = root.querySelector('#spin-btn-free'), b1 = root.querySelector('#spin-btn-1'), b10 = root.querySelector('#spin-btn-10');
    if (bf) bf.onclick = () => this.spin(1, true);
    if (b1) b1.onclick = () => this.spin(1, false);
    if (b10) b10.onclick = () => this.spin(10, false);
    this.updateSpinButtons();

    if (!_isSpinning) {
      stopLuckySpinLoop();
      const cv0 = document.getElementById('spin-wheel-cv');
      if (cv0) drawWheel(cv0, _wheelAngle, -1, _idleTick);
      if (document.body?.classList?.contains('gfx-low')) return;
      let skip = 0;
      const idleLoop = () => {
        if (!root.classList.contains('active') || _isSpinning) { if (!_isSpinning) _spinRaf = 0; return; }
        if (++skip % 4 === 0) {
          const cv = document.getElementById('spin-wheel-cv');
          if (cv) drawWheel(cv, _wheelAngle, -1, _idleTick++);
        }
        _spinRaf = requestAnimationFrame(idleLoop);
      };
      _spinRaf = requestAnimationFrame(idleLoop);
    }
  }
};
