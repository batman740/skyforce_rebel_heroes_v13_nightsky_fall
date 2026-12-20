/* === SKYFORCE: REBEL HEROES — MASTER COSMETICS REGISTRY, 8 CATEGORIES & STATE === */
import { HERO_SKINS, HERO_SKIN_MAP, getSkinsForHero } from './hero-skins.js';
import { WEAPON_SKINS, bindCosmeticSystem } from './weapon-skins.js';
import { ENEMY_SKINS } from './enemy-skins.js';
import { LOBBY_BACKGROUNDS, LOBBY_THEMES, PROFILE_COSMETICS, applyLobbyTheme, LobbyCustomUI } from './lobby-customization.js';

export const COSMETIC_STORAGE_KEY = 'skyforce_warfront_cosmetics_v1';

export const RARITIES = {
  common:    { id: 'common',    label: 'Common',    order: 1, color: '#94a3b8', bg: 'rgba(148,163,184,0.14)', glow: 'rgba(148,163,184,0.35)', refund: 25 },
  rare:      { id: 'rare',      label: 'Rare',      order: 2, color: '#38bdf8', bg: 'rgba(56,189,248,0.16)',  glow: 'rgba(56,189,248,0.45)',  refund: 55 },
  epic:      { id: 'epic',      label: 'Epic',      order: 3, color: '#a855f7', bg: 'rgba(168,85,247,0.18)',  glow: 'rgba(168,85,247,0.55)',  refund: 115 },
  legendary: { id: 'legendary', label: 'Legendary', order: 4, color: '#f5c242', bg: 'rgba(245,194,66,0.20)',  glow: 'rgba(245,194,66,0.70)',  refund: 240 },
  mythic:    { id: 'mythic',    label: 'Mythic',    order: 5, color: '#e879f9', bg: 'rgba(217,70,239,0.24)',  glow: 'rgba(232,121,249,0.85)', refund: 480 }
};

export const CATEGORIES = [
  { id: 'hero',       label: 'Hero Skins' },
  { id: 'weapon',     label: 'Weapon Skins' },
  { id: 'enemy',      label: 'Enemy Skins' },
  { id: 'background', label: 'Lobby Backgrounds' },
  { id: 'theme',      label: 'Lobby Themes' },
  { id: 'emote',      label: 'Emotes' },
  { id: 'fx',         label: 'Special Effects' },
  { id: 'profile',    label: 'Profile Cosmetics' }
];

export const EMOTES = [
  { id: 'emo_salute',     category: 'emote', kind: 'pose',     symbol: '★',  name: 'Vanguard Salute (Pose)',     rarity: 'common',    isDefault: true, color: '#e2e8f0', source: 'Starter Issue', desc: 'Crisp tactical victory salute above the Skyjet Core.' },
  { id: 'emo_assemble',   category: 'emote', kind: 'pose',     symbol: '🛡', name: 'Rebel Heroes Assemble Pose',     rarity: 'rare',      color: '#38bdf8', source: 'Standard Crate / Collection', desc: 'Projects a glowing Rebel Heroes shield crest mid-battle [E].' },
  { id: 'emo_dance_star', category: 'emote', kind: 'dance',    symbol: '🕺', name: 'Cosmo Outlaw Galaxy Groove',    rarity: 'epic',      color: '#fb923c', source: 'Premium Crate / Lucky Spin',  desc: 'Classic The Drift dance-off emote burst.' },
  { id: 'emo_worthy',     category: 'emote', kind: 'pose',     symbol: '⚡', name: 'Chosen Thunder Pose',        rarity: 'epic',      color: '#f5c242', source: 'Premium Crate / Lucky Spin',  desc: 'Flashes a crackling Tempest Lance lightning sigil.' },
  { id: 'emo_kaelith',    category: 'emote', kind: 'pose',     symbol: '🐆', name: 'Kaelith Forever Salute',     rarity: 'epic',      color: '#a855f7', source: 'Premium Crate',               desc: 'Crossed kaelithium gauntlets projection above your hero.' },
  { id: 'emo_inspect',    category: 'emote', kind: 'inspect',  symbol: '🔍', name: 'Weapon Inspect Flourish',    rarity: 'rare',      color: '#67e8f9', source: 'Standard Crate',              desc: 'Spins and showcases your equipped weapon sigil.' },
  { id: 'emo_3000',       category: 'emote', kind: 'entrance', symbol: '💎', name: 'Power Core 3000 Pulse',     rarity: 'legendary', color: '#38bdf8', source: 'Legendary Crate / Lucky Spin',desc: 'Beams a crystalline Forge heart hologram.' },
  { id: 'emo_snap',       category: 'emote', kind: 'celebrate',symbol: '✨', name: 'Cosmic Ascendance Celebration',rarity:'mythic',   color: '#e879f9', source: 'Mythic Crate / Lucky Spin',   desc: 'Unleashes an astral cosmic celebration banner.' }
];

export const SPECIAL_EFFECTS = [
  { id: 'fx_forge_sparks',   category: 'fx', slot: 'trail',   name: 'Forge Thruster Sparks',    rarity: 'common',    isDefault: true, color: '#fb923c', color2: '#fde047', source: 'Starter Issue',               desc: 'Clean golden-orange micro-thruster flight embers.' },
  { id: 'fx_arc_trail',      category: 'fx', slot: 'trail',   name: 'Power Core Stream',       rarity: 'rare',      color: '#38bdf8', color2: '#e0f2fe', source: 'Standard Crate / Lucky Spin', desc: 'Projects luminous cyan arc-energy rings in flight.' },
  { id: 'fx_kaelithium_pulse',category: 'fx', slot: 'aura',    name: 'Kaelithium Kinetic Aura',   rarity: 'epic',      color: '#a855f7', color2: '#e879f9', source: 'Premium Crate / Lucky Spin',  desc: 'Surrounds flying heroes with reactive Kaelithan sparks.' },
  { id: 'fx_chaos_embers',   category: 'fx', slot: 'elim',    name: 'Chaos Elimination Burst',  rarity: 'epic',      color: '#f43f5e', color2: '#fda4af', source: 'Premium Crate / Lucky Spin',  desc: 'Triggers crimson reality-fracture sparks on enemy takedowns.' },
  { id: 'fx_skybridge_prism',  category: 'fx', slot: 'trail',   name: 'Skybridge Prism Wake',       rarity: 'legendary', color: '#f5c242', color2: '#a855f7', source: 'Legendary Crate / Lucky Spin',desc: 'Leaves a shimmering Stormborn prism trail along every launch.' },
  { id: 'fx_elim_gold',      category: 'fx', slot: 'elim',    name: 'Legendary Golden Finish',  rarity: 'legendary', color: '#f5c242', color2: '#fef08a', source: 'Legendary Crate',             desc: 'Explodes defeated Warlord units into golden shock rings.' },
  { id: 'fx_cosmic_nebula',  category: 'fx', slot: 'aura',    name: 'Cosmic Nebula Aura',       rarity: 'mythic',    color: '#e879f9', color2: '#38bdf8', source: 'Mythic Crate / Lucky Spin',   desc: 'Trails swirling astral stardust and twin-color flares.' },
  { id: 'vic_steel_flash',   category: 'fx', slot: 'victory', name: 'Vanguard Victory Beacon',  rarity: 'common',    isDefault: true, color: '#94a3b8', color2: '#e2e8f0', source: 'Starter Issue',               desc: 'Tactical victory flash above the Skyjet Core.' },
  { id: 'vic_golden_flare',  category: 'fx', slot: 'victory', name: 'Rebel Heroes Gold Salute',     rarity: 'rare',      color: '#f5c242', color2: '#fde047', source: 'Standard Crate',              desc: 'Radiates golden triumph shockwaves on stage clear.' },
  { id: 'vic_skybridge_beam',  category: 'fx', slot: 'victory', name: 'Skybridge Sky Pillar',       rarity: 'legendary', color: '#38bdf8', color2: '#f5c242', source: 'Legendary Crate',             desc: 'Calls down orbital Skybridge rays upon winning.' },
  { id: 'vic_chaos_crown',   category: 'fx', slot: 'victory', name: 'Mythic Chaos Starlight Crown',  rarity: 'mythic',    color: '#e879f9', color2: '#f43f5e', source: 'Mythic Crate / Lucky Spin',   desc: 'Detonates a celestial superstarlight celebration on victory.' }
];

export const COLLECTION_REWARDS = [
  { id: 'col_30',  target: 30,  name: 'Armory Initiate',     coins: 180, xp: 120 },
  { id: 'col_45',  target: 45,  name: 'Vanguard Curator',    coins: 340, xp: 240 },
  { id: 'col_65',  target: 65,  name: 'Ironhold Collector',coins: 600, xp: 400 },
  { id: 'col_90',  target: 90,  name: 'Mythic Archivist',    coins: 950, xp: 650 }
];

export const COSMETIC_CATALOG = [
  ...HERO_SKINS,
  ...WEAPON_SKINS,
  ...ENEMY_SKINS,
  ...LOBBY_BACKGROUNDS,
  ...LOBBY_THEMES,
  ...EMOTES,
  ...SPECIAL_EFFECTS,
  ...PROFILE_COSMETICS
];

export const COSMETIC_MAP = Object.fromEntries(COSMETIC_CATALOG.map(i => [i.id, i]));

export function getItemById(id) {
  return COSMETIC_MAP[id] || null;
}

export function randomFloat() {
  try {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return buf[0] / 4294967296;
    }
  } catch {}
  return Math.random();
}

export function rollWeighted(entries) {
  const total = entries.reduce((sum, e) => sum + Math.max(0, Number(e.weight) || 0), 0);
  if (total <= 0) return entries[0];
  let r = randomFloat() * total;
  for (let i = 0; i < entries.length; i++) {
    r -= Math.max(0, Number(entries[i].weight) || 0);
    if (r <= 0) return entries[i];
  }
  return entries[entries.length - 1];
}

const DEFAULT_UNLOCKED = COSMETIC_CATALOG.filter(i => i.isDefault).map(i => i.id);
const todayISO = () => new Date().toISOString().slice(0, 10);

function defaultState() {
  return {
    unlocked: [...DEFAULT_UNLOCKED],
    newItems: [],
    equipped: {
      weapon: 'wp_shield_sidearm',
      enemy: 'eskin_army_doomhold',
      background: 'bg_warlord_keep',
      theme: 'theme_dark',
      emote: 'emo_salute',
      fx: 'fx_forge_sparks',
      victory: 'vic_steel_flash',
      frame: 'frm_vanguard_steel',
      nameplate: 'np_standard',
      title: 'title_rookie',
      avatar: null,
      banner: null,
      heroSkins: { liberty_guard: 'hskin_liberty_guard_classic' }
    },
    lobbyConfig: {
      background: 'bg_warlord_keep',
      theme: 'theme_dark',
      featuredHeroId: 'liberty_guard',
      featuredSkinId: 'hskin_liberty_guard_classic',
      position: 'center',
      idleAnim: 'hover',
      entrance: 'portal',
      animations: { particles: true, lightning: true, portals: true, aircraft: true, fog: true, entrance: true }
    },
    claimedCollections: {},
    lastFreeSpinDate: '',
    spinHistory: [],
    crateHistory: [],
    recentRewards: [],
    unlockedAt: {}
  };
}

let _bridge = null;
let _state = null;
const _listeners = new Set();

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(COSMETIC_STORAGE_KEY) || 'null');
    const def = defaultState();
    _state = Object.assign(def, raw || {});
    _state.equipped = Object.assign(defaultState().equipped, _state.equipped || {});
    _state.equipped.heroSkins = Object.assign({}, _state.equipped.heroSkins || _state.equipped.characterSkins || {});
    _state.lobbyConfig = Object.assign(defaultState().lobbyConfig, _state.lobbyConfig || {});
    _state.lobbyConfig.animations = Object.assign(defaultState().lobbyConfig.animations, _state.lobbyConfig.animations || {});
    // Ensure every starter default outfit/item is always unlocked
    const set = new Set(Array.isArray(_state.unlocked) ? _state.unlocked : []);
    DEFAULT_UNLOCKED.forEach(id => set.add(id));
    _state.unlocked = [...set];
    if (!Array.isArray(_state.newItems)) _state.newItems = [];
    if (!Array.isArray(_state.spinHistory)) _state.spinHistory = [];
    if (!Array.isArray(_state.crateHistory)) _state.crateHistory = [];
    if (!Array.isArray(_state.recentRewards)) _state.recentRewards = [];
    if (!_state.claimedCollections || typeof _state.claimedCollections !== 'object') _state.claimedCollections = {};
    if (!_state.unlockedAt || typeof _state.unlockedAt !== 'object') _state.unlockedAt = {};
  } catch {
    _state = defaultState();
  }
}

function saveState() {
  try { localStorage.setItem(COSMETIC_STORAGE_KEY, JSON.stringify(_state)); } catch {}
  _listeners.forEach(fn => { try { fn(_state); } catch {} });
}

loadState();

export const CosmeticSystem = {
  init(bridge) {
    _bridge = bridge;
    bindCosmeticSystem(this);
    LobbyCustomUI.bind(this);
    applyLobbyTheme(_state.lobbyConfig.theme || _state.equipped.theme);
    saveState();
    return this;
  },

  subscribe(fn) {
    _listeners.add(fn);
    return () => _listeners.delete(fn);
  },

  getState() {
    if (!_state) loadState();
    return _state;
  },

  reset() {
    _state = defaultState();
    applyLobbyTheme(_state.lobbyConfig.theme);
    saveState();
  },

  getRarity(id) {
    return RARITIES[id] || RARITIES.common;
  },

  isUnlocked(itemId) {
    return _state.unlocked.includes(itemId);
  },

  isNew(itemId) {
    return _state.newItems.includes(itemId);
  },

  clearNew(itemId) {
    const idx = _state.newItems.indexOf(itemId);
    if (idx !== -1) {
      _state.newItems.splice(idx, 1);
      saveState();
    }
  },

  getCoins() {
    return _bridge?.Save?.d?.coins ?? 0;
  },

  addCoins(amt) {
    if (!amt || !_bridge?.Save) return;
    _bridge.Save.addCoins(amt);
    _bridge.UI?.hud?.();
  },

  spendCoins(amt) {
    if (!_bridge?.Save || amt <= 0) return false;
    if (_bridge.Save.d.coins < amt) return false;
    _bridge.Save.d.coins -= amt;
    _bridge.Save.save();
    _bridge.UI?.hud?.();
    return true;
  },

  sfx(name) {
    try { _bridge?.SFX?.[name]?.(); } catch {}
  },

  toast(msg) {
    try { _bridge?.UI?.toast?.(msg); } catch {}
  },

  openScreen(id) {
    try { _bridge?.UI?.show?.(id); } catch {}
  },

  getHeroes() {
    return _bridge?.HEROES || [];
  },

  getUnlockedHeroes() {
    const heroes = this.getHeroes();
    const owned = _bridge?.Save?.d?.heroes || ['liberty_guard'];
    return heroes.filter(h => owned.includes(h.id));
  },

  getHeroName(heroId) {
    return _bridge?.HERO_MAP?.[heroId]?.name || heroId;
  },

  getHeroSkinsForHero(heroId) {
    return getSkinsForHero(heroId);
  },

  canUseFreeDailySpin() {
    return _state.lastFreeSpinDate !== todayISO();
  },

  markFreeDailySpinUsed() {
    _state.lastFreeSpinDate = todayISO();
    saveState();
  },

  setLobbyOption(key, val) {
    _state.lobbyConfig[key] = val;
    if (key === 'background') _state.equipped.background = val;
    if (key === 'theme') { _state.equipped.theme = val; applyLobbyTheme(val); }
    if (key === 'featuredHeroId') {
      const eq = this.getEquippedCharacterSkin(val);
      _state.lobbyConfig.featuredSkinId = eq ? eq.id : `hskin_${val}_classic`;
    }
    if (key === 'featuredSkinId') {
      const sk = HERO_SKIN_MAP[val];
      if (sk && this.isUnlocked(val)) _state.equipped.heroSkins[sk.heroId] = val;
    }
    saveState();
    _bridge?.UI?.renderMenu?.();
  },

  toggleLobbyAnimation(animKey) {
    _state.lobbyConfig.animations[animKey] = !(_state.lobbyConfig.animations[animKey] !== false);
    saveState();
  },

  triggerLobbyEntrance() {
    if (_bridge?.Game) _bridge.Game.lobbyEntranceT = 35;
  },

  grantItem(itemId, sourceLabel = 'Reward') {
    const item = getItemById(itemId);
    if (!item) return null;
    const rarity = this.getRarity(item.rarity);
    const alreadyOwned = _state.unlocked.includes(itemId);
    let refundCoins = 0;

    if (alreadyOwned) {
      refundCoins = rarity.refund;
      this.addCoins(refundCoins);
    } else {
      _state.unlocked.push(itemId);
      _state.unlockedAt[itemId] = Date.now();
      if (!_state.newItems.includes(itemId)) _state.newItems.push(itemId);
    }

    const record = {
      itemId,
      name: item.name,
      category: item.category,
      rarity: item.rarity,
      duplicate: alreadyOwned,
      refundCoins,
      source: sourceLabel,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    _state.recentRewards.unshift(record);
    if (_state.recentRewards.length > 24) _state.recentRewards.length = 24;
    saveState();
    return { item, rarity, duplicate: alreadyOwned, refundCoins, record };
  },

  recordSpinHistory(entry) {
    _state.spinHistory.unshift(entry);
    if (_state.spinHistory.length > 30) _state.spinHistory.length = 30;
    _bridge?.SaveSystem?.recordEvent?.('pulls', 1);
    saveState();
  },

  recordCrateHistory(entry) {
    _state.crateHistory.unshift(entry);
    if (_state.crateHistory.length > 30) _state.crateHistory.length = 30;
    _bridge?.SaveSystem?.recordEvent?.('pulls', 1);
    saveState();
  },

  claimCollectionReward(id) {
    const cr = COLLECTION_REWARDS.find(c => c.id === id);
    if (!cr || _state.claimedCollections[id]) return false;
    if (_state.unlocked.length < cr.target) return false;
    _state.claimedCollections[id] = true;
    this.addCoins(cr.coins);
    _bridge?.Save?.addXP?.(cr.xp);
    saveState();
    return cr;
  },

  equip(itemId) {
    const item = getItemById(itemId);
    if (!item || !this.isUnlocked(itemId)) return false;
    this.clearNew(itemId);

    if (item.category === 'hero') {
      _state.equipped.heroSkins[item.heroId] = item.id;
      if (_state.lobbyConfig.featuredHeroId === item.heroId) {
        _state.lobbyConfig.featuredSkinId = item.id;
      }
    } else if (item.category === 'background') {
      _state.equipped.background = item.id;
      _state.lobbyConfig.background = item.id;
    } else if (item.category === 'theme') {
      _state.equipped.theme = item.id;
      _state.lobbyConfig.theme = item.id;
      applyLobbyTheme(item.id);
    } else if (item.category === 'fx') {
      if (item.slot === 'victory') _state.equipped.victory = item.id;
      else _state.equipped.fx = item.id;
    } else if (item.category === 'profile') {
      _state.equipped[item.slot || 'frame'] = item.id;
    } else {
      _state.equipped[item.category] = item.id;
    }

    saveState();
    _bridge?.Art?.buildPortraits?.();
    _bridge?.UI?.renderMenu?.();
    return true;
  },

  unequip(category, heroId = null, slot = null) {
    if (category === 'hero' && heroId) {
      delete _state.equipped.heroSkins[heroId];
    } else if (category === 'profile' && slot) {
      _state.equipped[slot] = null;
    } else if (category === 'fx' && slot === 'victory') {
      _state.equipped.victory = null;
    } else if (category in _state.equipped) {
      _state.equipped[category] = null;
    }
    saveState();
    _bridge?.Art?.buildPortraits?.();
    _bridge?.UI?.renderMenu?.();
  },

  getEquipped(slot) {
    return _state.equipped[slot] || null;
  },

  getEquippedItem(slot) {
    const id = this.getEquipped(slot);
    return id ? getItemById(id) : null;
  },

  getEquippedCharacterSkin(heroId) {
    const sid = _state.equipped.heroSkins?.[heroId];
    return sid ? getItemById(sid) : null;
  },

  isEquipped(itemId) {
    const item = getItemById(itemId);
    if (!item) return false;
    if (item.category === 'hero') return _state.equipped.heroSkins?.[item.heroId] === item.id;
    if (item.category === 'fx' && item.slot === 'victory') return _state.equipped.victory === item.id;
    if (item.category === 'profile') return _state.equipped[item.slot || 'frame'] === item.id;
    return _state.equipped[item.category] === item.id;
  },

  getCollectionStats() {
    const total = COSMETIC_CATALOG.length;
    const unlockedItems = _state.unlocked.map(id => getItemById(id)).filter(Boolean);
    const unlocked = unlockedItems.length;
    const legendary = unlockedItems.filter(i => i.rarity === 'legendary').length;
    const mythic = unlockedItems.filter(i => i.rarity === 'mythic').length;
    const pct = total ? Math.round((unlocked / total) * 100) : 0;

    return {
      total,
      unlocked,
      legendary,
      mythic,
      pct,
      newCount: _state.newItems.length,
      equippedWeapon: this.getEquippedItem('weapon'),
      equippedEnemySkin: this.getEquippedItem('enemy'),
      equippedFrame: this.getEquippedItem('frame'),
      equippedTitle: this.getEquippedItem('title'),
      equippedNameplate: this.getEquippedItem('nameplate'),
      equippedAvatar: this.getEquippedItem('avatar'),
      equippedBanner: this.getEquippedItem('banner'),
      equippedFx: this.getEquippedItem('fx'),
      equippedVictory: this.getEquippedItem('victory'),
      equippedEmote: this.getEquippedItem('emote'),
      equippedBg: this.getEquippedItem('background'),
      equippedTheme: this.getEquippedItem('theme'),
      recentRewards: _state.recentRewards.slice(0, 6)
    };
  }
};
