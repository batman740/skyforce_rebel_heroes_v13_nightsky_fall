/* === SKYFORCE: REBEL HEROES — CENTRALIZED DIFFICULTY CONFIGURATION === */

export const DIFFICULTY_LEVELS = {
  easy: {
    id: 'easy',
    name: 'EASY',
    dmgMult: 0.55,        // 55% of normal baseline
    hpMult: 0.75,         // 75% of normal baseline
    rateMult: 1.45,       // Slower enemy attack frequency (45% longer cooldown)
    enemyCountDelta: -1,  // Fewer enemies per stage
    ammoDelta: 1,         // +1 Hero in squad
    rewardMult: 1.0,
    allowHazards: false,
    badge: '#34d399',
    desc: '55% Enemy Dmg · 75% Enemy HP · Slower Volleys · Fewer Foes · +1 Hero'
  },
  normal: {
    id: 'normal',
    name: 'NORMAL',
    dmgMult: 1.0,         // 100% baseline
    hpMult: 1.0,          // 100% baseline
    rateMult: 1.0,        // Standard balanced attack frequency
    enemyCountDelta: 0,
    ammoDelta: 0,
    rewardMult: 1.5,
    allowHazards: false,
    badge: '#f5c242',
    desc: '100% Baseline Dmg & HP · Standard Attack Timing · 1.5x Rewards'
  },
  hard: {
    id: 'hard',
    name: 'HARD',
    dmgMult: 1.25,        // 125% baseline
    hpMult: 1.20,         // 120% baseline
    rateMult: 0.86,       // Faster volleys & tighter telegraph timing
    enemyCountDelta: 0,
    ammoDelta: -1,
    rewardMult: 2.5,
    allowHazards: true,
    badge: '#fb923c',
    desc: '125% Enemy Dmg · 120% Enemy HP · Challenging Patterns · 2.5x Rewards'
  },
  extreme: {
    id: 'extreme',
    name: 'EXTREME',
    dmgMult: 1.55,        // 155% baseline
    hpMult: 1.45,         // 145% baseline
    rateMult: 0.74,       // Advanced attack patterns & hazards
    enemyCountDelta: 1,   // Extra enemy in squads (capped safely)
    ammoDelta: -1,
    rewardMult: 4.5,
    allowHazards: true,
    badge: '#ef4444',
    desc: '155% Enemy Dmg · 145% Enemy HP · Advanced Patterns · 4.5x Rewards'
  }
};

export function normalizeDifficultyId(id) {
  if (id === 'warfront') return 'extreme';
  return DIFFICULTY_LEVELS[id] ? id : 'normal';
}

export function getDifficultyConfig(id) {
  return DIFFICULTY_LEVELS[normalizeDifficultyId(id)];
}

export function listDifficulties() {
  return [
    DIFFICULTY_LEVELS.easy,
    DIFFICULTY_LEVELS.normal,
    DIFFICULTY_LEVELS.hard,
    DIFFICULTY_LEVELS.extreme
  ];
}
