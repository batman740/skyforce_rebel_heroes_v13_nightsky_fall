/* === SKYFORCE: REBEL HEROES — COSMETIC ENEMY & BOSS SKINS (STRICTLY VISUAL) === */

export const ENEMY_SKINS = [
  // Warlord Army Soldier Outfits
  {
    id: 'eskin_army_doomhold',
    category: 'enemy',
    group: 'Warlord Army Soldier',
    appliesTo: ['scout', 'trooper', 'turret'],
    name: 'Doomhold Iron Garrison',
    rarity: 'common',
    c: '#334155',
    eye: '#ef4444',
    cloak: '#064e3b',
    aura: null,
    isDefault: true,
    source: 'Default Issue',
    desc: 'Standard issue Doomhold gunmetal infantry plating.'
  },
  {
    id: 'eskin_army_crimson',
    category: 'enemy',
    group: 'Warlord Army Soldier',
    appliesTo: ['scout', 'trooper', 'turret'],
    name: 'Crimson Siege Legion',
    rarity: 'rare',
    c: '#7f1d1d',
    eye: '#fb923c',
    cloak: '#450a0a',
    aura: '#ef4444',
    source: 'Standard Crate / Collection',
    desc: 'Scarlet-painted Ironhold vanguard armor with orange visor optics.'
  },
  // Elite Guard Outfits
  {
    id: 'eskin_guard_emerald',
    category: 'enemy',
    group: 'Elite Guard',
    appliesTo: ['shield', 'summoner', 'berserker'],
    name: 'Emerald Arcane Guard',
    rarity: 'epic',
    c: '#064e3b',
    eye: '#34d399',
    cloak: '#10b981',
    aura: '#10b981',
    source: 'Premium Crate / Lucky Spin',
    desc: 'Runic emerald Warlord Keep guard armor etched with glowing conduits.'
  },
  {
    id: 'eskin_guard_obsidian',
    category: 'enemy',
    group: 'Elite Guard',
    appliesTo: ['shield', 'summoner', 'berserker'],
    name: 'Obsidian Royal Praetorian',
    rarity: 'legendary',
    c: '#18181b',
    eye: '#f5c242',
    cloak: '#78350f',
    aura: '#f5c242',
    source: 'Legendary Crate / Collection',
    desc: 'Gilded black Praetorian elite guard armor (cosmetic only).'
  },
  // Advanced Robot Skins
  {
    id: 'eskin_robot_cyber',
    category: 'enemy',
    group: 'Advanced Robot',
    appliesTo: ['drone', 'bomber', 'turret'],
    name: 'Cybernetic Neon-Cyan Chassis',
    rarity: 'rare',
    c: '#0f172a',
    eye: '#22d3ee',
    cloak: '#0e7490',
    aura: '#22d3ee',
    source: 'Standard Crate / Lucky Spin',
    desc: 'Omega Core-inspired chrome titanium shell with bright cyan targeting eyes.'
  },
  {
    id: 'eskin_robot_gold',
    category: 'enemy',
    group: 'Advanced Robot',
    appliesTo: ['drone', 'bomber', 'turret'],
    name: 'Gold-Plated Forge Sentinel',
    rarity: 'epic',
    c: '#78350f',
    eye: '#fde047',
    cloak: '#d97706',
    aura: '#f5c242',
    source: 'Premium Crate / Lucky Spin',
    desc: 'Gilded mechanical sentinel variant with solar thruster glow.'
  },
  // Dark Warrior Skins
  {
    id: 'eskin_dark_void',
    category: 'enemy',
    group: 'Dark Warrior',
    appliesTo: ['berserker', 'summoner', 'trooper'],
    name: 'Shadow Codex Void Knight',
    rarity: 'epic',
    c: '#2e1065',
    eye: '#e879f9',
    cloak: '#581c87',
    aura: '#a855f7',
    source: 'Premium Crate / Lucky Spin',
    desc: 'Corrupted Dark Dimension warplate pulsing with violet runes.'
  },
  {
    id: 'eskin_dark_hellfire',
    category: 'enemy',
    group: 'Dark Warrior',
    appliesTo: ['berserker', 'summoner', 'trooper'],
    name: 'Infernal Citadel Dreadnought',
    rarity: 'legendary',
    c: '#450a0a',
    eye: '#fde047',
    cloak: '#991b1b',
    aura: '#f97316',
    source: 'Legendary Crate / Limited Event',
    desc: 'Molten volcanic dread-plating glowing like Ironhold\'s Throne.'
  },
  // Boss Appearance Variants
  {
    id: 'eskin_boss_emperor',
    category: 'enemy',
    group: 'Boss Appearance',
    appliesTo: ['walker', 'ironclad_titan', 'commander', 'warlord_god'],
    name: 'White-Cloaked God Emperor Warlord',
    rarity: 'legendary',
    c: '#e2e8f0',
    eye: '#38bdf8',
    cloak: '#f8fafc',
    aura: '#f5c242',
    source: 'Legendary Crate / Lucky Spin',
    desc: 'Pure alabaster & gold Ironhold sovereign regalia for Act Bosses.'
  },
  {
    id: 'eskin_boss_cosmic',
    category: 'enemy',
    group: 'Boss Appearance',
    appliesTo: ['walker', 'ironclad_titan', 'commander', 'warlord_god'],
    name: 'Cosmic Mythic Warlord Sovereign',
    rarity: 'mythic',
    c: '#312e81',
    eye: '#e879f9',
    cloak: '#4c1d95',
    aura: '#e879f9',
    source: 'Mythic Crate / Lucky Spin',
    desc: 'Astral nebula armor variant for all Bosses (does not boost HP or damage).'
  }
];

export const ENEMY_SKIN_MAP = Object.fromEntries(ENEMY_SKINS.map(s => [s.id, s]));

export function resolveEnemySkinColors(enemyType, activeSkinId) {
  if (!activeSkinId) return null;
  const skin = ENEMY_SKIN_MAP[activeSkinId];
  if (!skin) return null;
  // If user explicitly equipped an enemy skin, apply to matching unit group or universally for boss/all display
  if (skin.appliesTo.includes(enemyType) || skin.group === 'Warlord Army Soldier') {
    return skin;
  }
  return null;
}
