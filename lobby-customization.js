/* === SKYFORCE: REBEL HEROES — LOBBY CUSTOMIZATION, BACKGROUNDS, THEMES, ANIMATIONS & PROFILE === */

export const LOBBY_BACKGROUNDS = [
  { id: 'bg_warlord_keep',  category: 'background', name: 'Warlord Fortress',         rarity: 'common',    isDefault: true,  sky: ['#160a1e','#2b1021','#3d1414'], accent: '#10b981', ground: '#181a24', source: 'Starter Issue',               desc: 'Storm-swept Warlord Keep battlements pulsing with emerald conduits.' },
  { id: 'bg_hero_hq',    category: 'background', name: 'Rebel Heroes Headquarters', rarity: 'rare',      sky: ['#091326','#142442','#1e3a5f'], accent: '#38bdf8', ground: '#141d2e', source: 'Standard Crate / Collection', desc: 'Upstate New York Rebel Heroes Compound illuminated by Skyjet hangars.' },
  { id: 'bg_kaelith',        category: 'background', name: 'Kaelith Golden City',   rarity: 'epic',      sky: ['#120a24','#251447','#3b1c68'], accent: '#a855f7', ground: '#19142b', source: 'Premium Crate / Lucky Spin',  desc: 'Kaelithium spires rising above Golden City hover-trams and violet shields.' },
  { id: 'bg_ironhold',    category: 'background', name: 'Ironhold Citadel',   rarity: 'epic',      sky: ['#1c090c','#3b1116','#162820'], accent: '#f5c242', ground: '#1d1418', source: 'Premium Crate / Lucky Spin',  desc: 'Shattered patchwork realms colliding beneath Overlord spires.' },
  { id: 'bg_cosmic_galaxy',  category: 'background', name: 'Cosmic Galaxy',         rarity: 'legendary', sky: ['#040718','#10183d','#25114b'], accent: '#67e8f9', ground: '#0d1024', source: 'Legendary Crate / Lucky Spin',desc: 'Deep astral nebula swirling with starlight and Skybridge stardust.' },
  { id: 'bg_dark_dimension', category: 'background', name: 'Dark Dimension',        rarity: 'mythic',    sky: ['#160426','#31084d','#4c0b42'], accent: '#e879f9', ground: '#180926', source: 'Mythic Crate / Limited Event',desc: 'Surreal Dormammu rift spheres drifting through shattered geometric spires.' }
];

export const LOBBY_THEMES = [
  { id: 'theme_dark',      category: 'theme', name: 'Dark Vanguard Theme', rarity: 'common',    isDefault: true,  gold: '#f5c242', accent: '#38bdf8', surface: 'rgba(11,16,32,.92)', source: 'Starter Issue',               desc: 'Tactical obsidian and brushed steel AAA combat interface.' },
  { id: 'theme_golden',    category: 'theme', name: 'Golden Theme',        rarity: 'rare',      gold: '#fde047', accent: '#f59e0b', surface: 'rgba(26,20,8,.92)',  source: 'Standard Crate / Collection', desc: 'Royal Stormborn & Forge gilded interface borders.' },
  { id: 'theme_neon',      category: 'theme', name: 'Neon Cyber Theme',    rarity: 'epic',      gold: '#22d3ee', accent: '#34d399', surface: 'rgba(6,22,28,.92)',  source: 'Premium Crate / Lucky Spin',  desc: 'Electric cyan & emerald holographic HUD glow.' },
  { id: 'theme_cosmic',    category: 'theme', name: 'Cosmic Theme',        rarity: 'epic',      gold: '#c084fc', accent: '#38bdf8', surface: 'rgba(16,12,38,.92)', source: 'Premium Crate / Lucky Spin',  desc: 'Deep astral violet & starlight trim.' },
  { id: 'theme_legendary', category: 'theme', name: 'Legendary Theme',     rarity: 'legendary', gold: '#fbbf24', accent: '#fb7185', surface: 'rgba(28,14,18,.92)', source: 'Legendary Crate / Lucky Spin',desc: 'Blazing solar gold & crimson sovereign highlights.' },
  { id: 'theme_mythic',    category: 'theme', name: 'Mythic Astral Theme', rarity: 'mythic',    gold: '#e879f9', accent: '#34d399', surface: 'rgba(20,8,34,.92)',  source: 'Mythic Crate / Limited Event',desc: 'Celestial magenta & emerald Ironhold Supreme interface.' }
];

export const LOBBY_ANIMATIONS = [
  { id: 'anim_particles', name: 'Floating Energy Particles', key: 'particles' },
  { id: 'anim_lightning', name: 'Arcane Lightning Bolts',    key: 'lightning' },
  { id: 'anim_portals',   name: 'Eldritch Spinning Portals', key: 'portals' },
  { id: 'anim_aircraft',  name: 'Flying Skyjets & Ships',   key: 'aircraft' },
  { id: 'anim_fog',       name: 'Atmospheric War Fog',       key: 'fog' },
  { id: 'anim_entrance',  name: 'Hero Entrance Surge',       key: 'entrance' }
];

export const HERO_IDLE_ANIMS = [
  { id: 'hover',  name: 'Levitating Hover' },
  { id: 'breathe',name: 'Combat Breathing' },
  { id: 'heroic', name: 'Heroic Pulse' },
  { id: 'ready',  name: 'Tactical Ready' }
];

export const HERO_POSITIONS = [
  { id: 'left',   name: 'Left Flank', xRatio: 0.34 },
  { id: 'center', name: 'Center Stage', xRatio: 0.50 },
  { id: 'right',  name: 'Right Showcase', xRatio: 0.64 }
];

export const ENTRANCE_EFFECTS = [
  { id: 'portal',   name: 'Eldritch Portal',  color: '#f59e0b' },
  { id: 'lightning',name: 'Tempest Lance Strike',   color: '#38bdf8' },
  { id: 'skybridge',  name: 'Skybridge Beam',     color: '#a855f7' },
  { id: 'pulse', name: 'Forge Thruster',   color: '#ef4444' }
];

export const PROFILE_COSMETICS = [
  // Frames
  { id: 'frm_vanguard_steel', category: 'profile', slot: 'frame',     name: 'Vanguard Titanium Frame',  rarity: 'common',    isDefault: true, border: '#64748b', glow: 'rgba(148,163,184,0.35)', source: 'Starter Issue',               desc: 'Brushed gunmetal tactical border.' },
  { id: 'frm_forge_arc',      category: 'profile', slot: 'frame',     name: 'Forge Arc Telemetry Frame',rarity: 'rare',      border: '#38bdf8', glow: 'rgba(56,189,248,0.55)',  source: 'Standard Crate',              desc: 'Illuminated cyan Forge HUD framing.' },
  { id: 'frm_kaelith_royal',  category: 'profile', slot: 'frame',     name: 'Kaelith Kinetic Crest',    rarity: 'epic',      border: '#a855f7', glow: 'rgba(168,85,247,0.6)',   source: 'Premium Crate / Lucky Spin',  desc: 'Ornate purple kaelithium profile crest.' },
  { id: 'frm_stormhome_gold',    category: 'profile', slot: 'frame',     name: 'Stormborn Sovereign Frame',rarity: 'legendary', border: '#f5c242', glow: 'rgba(245,194,66,0.7)',   source: 'Legendary Crate / Lucky Spin',desc: 'Gilded royal Stormborn border.' },
  { id: 'frm_warfront_god',   category: 'profile', slot: 'frame',     name: 'Ironhold Mythic Crown', rarity: 'mythic',    border: '#e879f9', glow: 'rgba(232,121,249,0.85)', source: 'Mythic Crate / Limited Event',desc: 'Cosmic purple & emerald sovereign crown frame.' },
  // Nameplates
  { id: 'np_standard',        category: 'profile', slot: 'nameplate', name: 'Vanguard Steel Plate',     rarity: 'common',    isDefault: true, color: '#e2e8f0', bg: 'rgba(30,41,59,.7)', source: 'Starter Issue', desc: 'Standard tactical commander nameplate.' },
  { id: 'np_golden_forge',    category: 'profile', slot: 'nameplate', name: 'Forge Gold Nameplate',     rarity: 'legendary', color: '#fde047', bg: 'linear-gradient(90deg,rgba(120,53,15,.85),rgba(245,194,66,.28))', source: 'Legendary Crate', desc: 'Gilded holographic nameplate.' },
  { id: 'np_cosmic_rift',     category: 'profile', slot: 'nameplate', name: 'Astral Rift Nameplate',    rarity: 'mythic',    color: '#e879f9', bg: 'linear-gradient(90deg,rgba(76,29,149,.85),rgba(16,185,129,.28))', source: 'Mythic Crate', desc: 'Cosmic magenta gradient nameplate.' },
  // Player Titles
  { id: 'title_rookie',       category: 'profile', slot: 'title',     name: 'Rebel Heroes Recruit',         rarity: 'common',    isDefault: true, titleText: 'REBEL HEROES RECRUIT',   color: '#94a3b8', source: 'Starter Issue', desc: 'Official Rebel Heroes Initiative title.' },
  { id: 'title_slayer',       category: 'profile', slot: 'title',     name: 'Warfront Tactician',       rarity: 'epic',      titleText: 'WARFRONT TACTICIAN', color: '#38bdf8', source: 'Campaign / Premium Crate', desc: 'Battle-tested Citadel tactician title.' },
  { id: 'title_mightiest',    category: 'profile', slot: 'title',     name: 'Realm\'s Mightiest',       rarity: 'legendary', titleText: 'REALM\'S MIGHTIEST', color: '#f5c242', source: 'Legendary Crate / Collection', desc: 'Legendary title reserved for elite heroes.' },
  { id: 'title_sovereign',    category: 'profile', slot: 'title',     name: 'Ironhold Sovereign',    rarity: 'mythic',    titleText: 'IRONHOLD SOVEREIGN', color: '#e879f9', source: 'Mythic Crate / Lucky Spin', desc: 'Supreme mythic collector title.' },
  // Animated Avatars & Banners
  { id: 'av_arc_core',        category: 'profile', slot: 'avatar',    name: 'Animated Arc Core Avatar', rarity: 'rare',      icon: '⚛', color: '#38bdf8', source: 'Standard Crate / Collection', desc: 'Pulsing Forge miniature reactor avatar.' },
  { id: 'av_cosmic_eye',      category: 'profile', slot: 'avatar',    name: 'Eye of the Spire Avatar',   rarity: 'mythic',    icon: '۞', color: '#e879f9', source: 'Mythic Crate / Lucky Spin', desc: 'Spinning Sanctum mystic relic avatar.' },
  { id: 'ban_kaelith',        category: 'profile', slot: 'banner',    name: 'Kaelith Royal Banner',     rarity: 'epic',      color: '#a855f7', bg: 'linear-gradient(120deg,#1e1b4b,#4c1d95)', source: 'Premium Crate', desc: 'Ceremonial Kaelithium banner backdrop.' }
];

export const LOBBY_BG_MAP = Object.fromEntries(LOBBY_BACKGROUNDS.map(b => [b.id, b]));
export const LOBBY_THEME_MAP = Object.fromEntries(LOBBY_THEMES.map(t => [t.id, t]));

export function applyLobbyTheme(themeId) {
  const th = LOBBY_THEME_MAP[themeId] || LOBBY_THEMES[0];
  const root = document?.documentElement;
  if (root && root.style && root.style.setProperty) {
    root.style.setProperty('--gold2', th.gold);
    root.style.setProperty('--cyan2', th.accent);
    root.style.setProperty('--panel', th.surface);
  }
  return th;
}

const _bgCache = new Map();

function getStaticLobbyBg(bgId, themeId, fogOn, W, H, GROUND) {
  const key = `${bgId}|${themeId}|${fogOn ? 1 : 0}|${W}x${H}`;
  const cached = _bgCache.get(key);
  if (cached) return cached;

  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const bg = LOBBY_BG_MAP[bgId] || LOBBY_BACKGROUNDS[0];
  const th = LOBBY_THEME_MAP[themeId] || LOBBY_THEMES[0];

  const g = c.createLinearGradient(0, 0, 0, GROUND);
  g.addColorStop(0, bg.sky[0]);
  g.addColorStop(0.55, bg.sky[1]);
  g.addColorStop(1, bg.sky[2]);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);

  c.save();
  if (bgId === 'bg_cosmic_galaxy') {
    c.globalAlpha = 0.35;
    const neb = c.createRadialGradient(840, 210, 20, 840, 210, 260);
    neb.addColorStop(0, '#a855f7'); neb.addColorStop(0.5, '#38bdf8'); neb.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = neb; c.beginPath(); c.arc(840, 210, 260, 0, Math.PI * 2); c.fill();
  } else if (bgId === 'bg_hero_hq') {
    c.fillStyle = '#091122';
    c.fillRect(580, GROUND - 260, 120, 260);
    c.fillRect(720, GROUND - 180, 180, 180);
    c.strokeStyle = '#38bdf8'; c.globalAlpha = 0.55; c.lineWidth = 3;
    c.beginPath(); c.arc(640, GROUND - 190, 28, 0, Math.PI * 2); c.stroke();
  } else if (bgId === 'bg_kaelith') {
    c.fillStyle = '#140b29';
    const xs = [540, 650, 760, 890];
    for (let idx = 0; idx < xs.length; idx++) {
      const x = xs[idx], hh = 150 + (idx % 2) * 75;
      c.fillRect(x, GROUND - hh, 56, hh);
      c.strokeStyle = '#a855f7'; c.globalAlpha = 0.4; c.strokeRect(x + 6, GROUND - hh + 10, 44, hh - 20);
    }
  } else if (bgId !== 'bg_dark_dimension') {
    c.fillStyle = '#090d16';
    c.beginPath(); c.moveTo(0, GROUND);
    const xs = [0, 160, 280, 420, 560, 660, 760, 880, 1020, 1180, 1280];
    const ys = [460, 390, 430, 340, 220, 320, 200, 330, 260, 410, 460];
    for (let i = 0; i < xs.length; i++) c.lineTo(xs[i], ys[i]);
    c.lineTo(W, GROUND); c.closePath(); c.fill();
  }
  c.restore();

  if (fogOn) {
    const fogGrad = c.createLinearGradient(0, GROUND - 150, 0, GROUND);
    fogGrad.addColorStop(0, 'rgba(0,0,0,0)');
    fogGrad.addColorStop(1, bg.accent + '24');
    c.fillStyle = fogGrad;
    c.fillRect(0, GROUND - 150, W, 150);
  }

  c.fillStyle = bg.ground;
  c.fillRect(0, GROUND, W, H - GROUND);
  c.fillStyle = th.gold;
  c.globalAlpha = 0.45;
  c.fillRect(0, GROUND, W, 3);
  c.globalAlpha = 1;

  if (_bgCache.size >= 3) {
    const oldest = _bgCache.keys().next().value;
    if (oldest !== undefined) _bgCache.delete(oldest);
  }
  _bgCache.set(key, cv);
  return cv;
}

export function renderLobbyScene(c, {
  bgId = 'bg_warlord_keep',
  themeId = 'theme_dark',
  anims = {},
  liteMode = false,
  heroCfg = {},
  tick = 0,
  entranceT = 0,
  W = 1280,
  H = 720,
  GROUND = 646,
  drawHeroFn = null,
  drawWeaponFn = null,
  equippedWeapon = null
}) {
  const bg = LOBBY_BG_MAP[bgId] || LOBBY_BACKGROUNDS[0];
  const th = LOBBY_THEME_MAP[themeId] || LOBBY_THEMES[0];

  // Fast cached static background blit
  if (typeof document !== 'undefined') {
    c.drawImage(getStaticLobbyBg(bgId, themeId, !liteMode && anims.fog !== false, W, H, GROUND), 0, 0);
  }

  // Lightweight dynamic background effects only
  if (!liteMode) {
    if (bgId === 'bg_cosmic_galaxy') {
      for (let i = 0; i < 24; i++) {
        const sx = (i * 211 + 40) % W, sy = (i * 113 + 25) % (GROUND - 80);
        c.fillStyle = i % 3 === 0 ? th.accent : '#fff';
        c.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(tick * 0.03 + i));
        c.fillRect(sx, sy, i % 4 === 0 ? 3 : 2, i % 4 === 0 ? 3 : 2);
      }
      c.globalAlpha = 1;
    } else if (bgId === 'bg_dark_dimension') {
      c.save();
      c.globalAlpha = 0.25; c.lineWidth = 2.5;
      for (let r = 1; r <= 4; r++) {
        c.strokeStyle = r % 2 ? '#e879f9' : '#38bdf8';
        c.beginPath(); c.arc(760, 220, r * 46 + Math.sin(tick * 0.02 + r) * 8, 0, Math.PI * 2); c.stroke();
      }
      c.restore();
    }

    // Animated Eldritch Portals
    if (anims.portals !== false) {
      c.save();
      c.translate(W * 0.78, 260);
      c.rotate(tick * 0.025);
      c.strokeStyle = th.gold; c.globalAlpha = 0.42; c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, 0, 58, 0, Math.PI * 2); c.stroke();
      c.setLineDash([8, 6]);
      c.beginPath(); c.arc(0, 0, 44, 0, Math.PI * 2); c.stroke();
      c.restore();
    }

    // Flying Aircraft (Skyjet / Airships)
    if (anims.aircraft !== false) {
      const ax = ((tick * 1.4) % (W + 180)) - 90;
      const ay = 118 + Math.sin(tick * 0.03) * 10;
      c.fillStyle = '#0f172a'; c.strokeStyle = bg.accent; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(ax - 38, ay); c.lineTo(ax + 38, ay); c.lineTo(ax + 18, ay + 12); c.lineTo(ax - 28, ay + 10);
      c.closePath(); c.fill(); c.stroke();
    }

    // Lightning Effects
    if (anims.lightning !== false && tick % 190 < 7) {
      c.strokeStyle = bg.accent; c.lineWidth = 2.5; c.globalAlpha = 0.75;
      c.beginPath();
      let lx = 720 + ((tick * 17) % 340), ly = 0; c.moveTo(lx, ly);
      for (let i = 0; i < 6; i++) { lx += (i % 2 ? 24 : -26); ly += 54; c.lineTo(lx, ly); }
      c.stroke();
      c.globalAlpha = 1;
    }

    // Floating Energy Particles (capped and batched via fillRect for speed)
    if (anims.particles !== false) {
      c.globalAlpha = 0.55;
      for (let i = 0; i < 18; i++) {
        const px = ((i * 107 + tick * 0.9) % W + W) % W;
        const py = GROUND - ((i * 61 + tick * 1.1) % GROUND);
        c.fillStyle = i % 2 ? bg.accent : th.gold;
        c.fillRect(px, py, 3, 3);
      }
      c.globalAlpha = 1;
    }
  }

  // Featured Lobby Character Showcase
  if (drawHeroFn && heroCfg.heroId) {
    const posSpec = HERO_POSITIONS.find(p => p.id === heroCfg.position) || HERO_POSITIONS[1];
    const hx = W * posSpec.xRatio;
    const idle = heroCfg.idleAnim || 'hover';
    const bob = idle === 'hover' ? Math.sin(tick * 0.06) * 10
              : idle === 'heroic' ? Math.sin(tick * 0.08) * 5
              : idle === 'breathe' ? Math.sin(tick * 0.04) * 3 : 0;
    const hy = GROUND - 86 + bob;

    // Fast pedestal glow ellipse (no per-frame radial gradient allocation)
    c.save();
    c.fillStyle = th.gold + '26';
    c.beginPath(); c.ellipse(hx, GROUND - 6, 92, 22, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = th.gold + '44';
    c.beginPath(); c.ellipse(hx, GROUND - 6, 52, 12, 0, 0, Math.PI * 2); c.fill();

    // Special entrance surge animation (when lobby opens or hero switches)
    if (anims.entrance !== false && entranceT > 0) {
      const ent = ENTRANCE_EFFECTS.find(e => e.id === heroCfg.entrance) || ENTRANCE_EFFECTS[0];
      const prog = entranceT / 35;
      c.strokeStyle = ent.color;
      c.globalAlpha = prog;
      c.lineWidth = 3;
      c.beginPath(); c.arc(hx, hy, 50 + (1 - prog) * 70, 0, Math.PI * 2); c.stroke();
      c.globalAlpha = 1;
    }

    c.translate(hx, hy);
    drawHeroFn(c, heroCfg.heroId, 2.85, tick, false, heroCfg.skinId || null);
    if (equippedWeapon && drawWeaponFn) {
      c.save();
      c.translate(38, 8);
      drawWeaponFn(c, equippedWeapon, tick, 1.05, true);
      c.restore();
    }
    c.restore();
  }
}

let _cs = null;

export const LobbyCustomUI = {
  bind(cs) {
    _cs = cs;
  },

  render(containerId = 'scr-lobby') {
    if (!_cs) return;
    const root = document.getElementById(containerId);
    if (!root) return;

    const st = _cs.getState();
    const cfg = st.lobbyConfig;
    const unlockedBgs = LOBBY_BACKGROUNDS.filter(b => _cs.isUnlocked(b.id));
    const unlockedThemes = LOBBY_THEMES.filter(t => _cs.isUnlocked(t.id));
    const unlockedHeroes = _cs.getUnlockedHeroes?.() || [];
    const heroSkinsForLead = (_cs.getHeroSkinsForHero?.(cfg.featuredHeroId) || []).filter(s => _cs.isUnlocked(s.id));

    root.querySelector('#lobby-sub').textContent = `Customize Main Lobby Scenery, Theme, Animations, Featured Hero & Profile`;

    // 1. Backgrounds
    const bgBox = root.querySelector('#lob-bgs');
    bgBox.innerHTML = '';
    LOBBY_BACKGROUNDS.forEach(b => {
      const un = _cs.isUnlocked(b.id), eq = cfg.background === b.id;
      const btn = document.createElement('button');
      btn.className = `btn sm ${eq ? 'gold' : ''}`;
      btn.disabled = !un;
      btn.textContent = un ? (eq ? `✓ ${b.name}` : b.name) : `${b.name} (Locked)`;
      btn.onclick = () => { _cs.sfx('click'); _cs.setLobbyOption('background', b.id); this.render(containerId); };
      bgBox.appendChild(btn);
    });

    // 2. Themes
    const thBox = root.querySelector('#lob-themes');
    thBox.innerHTML = '';
    LOBBY_THEMES.forEach(t => {
      const un = _cs.isUnlocked(t.id), eq = cfg.theme === t.id;
      const btn = document.createElement('button');
      btn.className = `btn sm ${eq ? 'gold' : ''}`;
      btn.disabled = !un;
      btn.textContent = un ? (eq ? `✓ ${t.name}` : t.name) : `${t.name} (Locked)`;
      btn.onclick = () => { _cs.sfx('upgrade'); _cs.setLobbyOption('theme', t.id); applyLobbyTheme(t.id); this.render(containerId); };
      thBox.appendChild(btn);
    });

    // 3. Animations toggles
    const animBox = root.querySelector('#lob-anims');
    animBox.innerHTML = '';
    LOBBY_ANIMATIONS.forEach(a => {
      const on = cfg.animations[a.key] !== false;
      const btn = document.createElement('button');
      btn.className = `btn sm ${on ? 'green' : ''}`;
      btn.textContent = `${a.name}: ${on ? 'ON' : 'OFF'}`;
      btn.onclick = () => { _cs.sfx('click'); _cs.toggleLobbyAnimation(a.key); this.render(containerId); };
      animBox.appendChild(btn);
    });

    // 4. Character Display controls
    const heroSel = root.querySelector('#lob-hero-sel');
    heroSel.innerHTML = unlockedHeroes.map(h => `<option value="${h.id}" ${cfg.featuredHeroId === h.id ? 'selected' : ''}>${h.name}</option>`).join('');
    heroSel.onchange = (e) => { _cs.sfx('click'); _cs.setLobbyOption('featuredHeroId', e.target.value); this.render(containerId); };

    const skinSel = root.querySelector('#lob-skin-sel');
    skinSel.innerHTML = heroSkinsForLead.map(s => `<option value="${s.id}" ${cfg.featuredSkinId === s.id ? 'selected' : ''}>${s.name} (${s.rarity.toUpperCase()})</option>`).join('');
    skinSel.onchange = (e) => { _cs.sfx('upgrade'); _cs.setLobbyOption('featuredSkinId', e.target.value); this.render(containerId); };

    const posSel = root.querySelector('#lob-pos-sel');
    posSel.innerHTML = HERO_POSITIONS.map(p => `<option value="${p.id}" ${cfg.position === p.id ? 'selected' : ''}>${p.name}</option>`).join('');
    posSel.onchange = (e) => { _cs.sfx('click'); _cs.setLobbyOption('position', e.target.value); };

    const idleSel = root.querySelector('#lob-idle-sel');
    idleSel.innerHTML = HERO_IDLE_ANIMS.map(i => `<option value="${i.id}" ${cfg.idleAnim === i.id ? 'selected' : ''}>${i.name}</option>`).join('');
    idleSel.onchange = (e) => { _cs.sfx('click'); _cs.setLobbyOption('idleAnim', e.target.value); };

    const entSel = root.querySelector('#lob-ent-sel');
    entSel.innerHTML = ENTRANCE_EFFECTS.map(en => `<option value="${en.id}" ${cfg.entrance === en.id ? 'selected' : ''}>${en.name}</option>`).join('');
    entSel.onchange = (e) => { _cs.sfx('upgrade'); _cs.setLobbyOption('entrance', e.target.value); _cs.triggerLobbyEntrance?.(); };

    // 5. Profile Cosmetics quick pickers
    const profBox = root.querySelector('#lob-profile-opts');
    profBox.innerHTML = '';
    ['frame', 'title', 'nameplate', 'avatar', 'banner'].forEach(slot => {
      const items = PROFILE_COSMETICS.filter(p => p.slot === slot && _cs.isUnlocked(p.id));
      const row = document.createElement('div');
      row.style.display = 'flex'; row.style.gap = '6px'; row.style.flexWrap = 'wrap'; row.style.alignItems = 'center';
      row.innerHTML = `<span class="mono" style="font-size:11px;color:var(--muted);min-width:78px;">${slot.toUpperCase()}</span>`;
      items.forEach(it => {
        const eq = _cs.isEquipped(it.id);
        const b = document.createElement('button');
        b.className = `btn sm ${eq ? 'gold' : ''}`;
        b.textContent = it.name;
        b.onclick = () => { _cs.sfx('upgrade'); _cs.equip(it.id); this.render(containerId); };
        row.appendChild(b);
      });
      profBox.appendChild(row);
    });
  }
};
