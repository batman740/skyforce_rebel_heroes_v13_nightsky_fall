/* === SKYFORCE: REBEL HEROES — CENTRALIZED ENEMY & COMBAT BALANCING === */
import { getDifficultyConfig } from './difficulty.js';

export const BALANCE_LIMITS = {
  minDamage: 2,
  maxEnemyDamage: 18,
  maxBossDamage: 26,
  minCooldownFrames: 96,   // Never fire faster than 1.6s even on Extreme
  maxCooldownFrames: 300,  // Cap longest wait at 5.0s
  telegraphFrames: 42,     // 0.70s clear red laser telegraph before firing
  bunkerGraceFrames: 55,   // ~0.92s recovery window between bunker hits
  heroGraceFrames: 28,     // ~0.47s grace after mid-air hit
  turnRepairHp: 4,         // Modest bunker stabilizer recovery per turn
  minSpawnX: 660,          // Enemies never spawn close to player bunker/slingshot
  maxSpawnX: 1210,
  maxProjectileSpeed: 12.5,
  maxActiveEnemies: 20
};

/**
 * Rebalanced Normal-baseline unit parameters so normal foes cannot burst-kill
 * a 100 HP Skyjet Core and bosses feel threatening yet fair.
 */
export const ENEMY_BALANCE_BASE = {
  scout:      { baseDmg: 4,  baseHp: 2.0, baseCooldown: 162, bolts: 1, flySpeed: 0.32, isBoss: false },
  trooper:    { baseDmg: 5,  baseHp: 3.0, baseCooldown: 168, bolts: 2, flySpeed: 0.25, isBoss: false },
  drone:      { baseDmg: 4,  baseHp: 1.8, baseCooldown: 150, bolts: 1, flySpeed: 0.42, isBoss: false },
  shield:     { baseDmg: 5,  baseHp: 4.0, baseCooldown: 174, bolts: 1, flySpeed: 0.22, isBoss: false },
  turret:     { baseDmg: 7,  baseHp: 5.0, baseCooldown: 176, bolts: 1, flySpeed: 0.00, isBoss: false },
  summoner:   { baseDmg: 5,  baseHp: 3.4, baseCooldown: 192, bolts: 1, flySpeed: 0.30, isBoss: false },
  walker:     { baseDmg: 8,  baseHp: 11.5,baseCooldown: 156, bolts: 2, flySpeed: 0.20, isBoss: true  },
  bomber:     { baseDmg: 7,  baseHp: 4.6, baseCooldown: 172, bolts: 1, flySpeed: 0.36, isBoss: false },
  berserker:  { baseDmg: 6,  baseHp: 5.4, baseCooldown: 168, bolts: 1, flySpeed: 0.28, isBoss: false },
  ironclad_titan: { baseDmg: 9,  baseHp: 14.5,baseCooldown: 148, bolts: 2, flySpeed: 0.18, isBoss: true  },
  commander:  { baseDmg: 8,  baseHp: 13.0,baseCooldown: 152, bolts: 2, flySpeed: 0.24, isBoss: true  },
  warlord_god:   { baseDmg: 11, baseHp: 21.0,baseCooldown: 138, bolts: 2, flySpeed: 0.26, isBoss: true  }
};

export function clampVal(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Gradual stage scaling across all 90 campaign stages (+ Endless wave support).
 * Starts at 1.00 on Stage 1 and grows gently to ~1.45 by Stage 90.
 */
export function getStageScaling(stageId = 1, endlessWave = 0) {
  if (endlessWave > 0) {
    return clampVal(1 + (endlessWave - 1) * 0.045, 1.0, 1.85);
  }
  const s = clampVal(Number(stageId) || 1, 1, 90);
  return 1 + ((s - 1) / 89) * 0.45;
}

/**
 * Centralized damage formula (NO hidden extra multipliers):
 * Final Damage = Base Damage × Difficulty Multiplier × Stage Scaling
 * Clamped cleanly between minDamage and maxEnemyDamage/maxBossDamage.
 * When a unit fires multiple bolts (e.g. burst/missile), perBolt divides total
 * volley damage fairly instead of multiplying total damage by bolt count.
 */
export function calculateEnemyDamage({
  enemyType,
  difficultyId = 'normal',
  stageId = 1,
  endlessWave = 0,
  mode = 'campaign',
  bossPhase = 1,
  splitBolts = 1
}) {
  const spec = ENEMY_BALANCE_BASE[enemyType] || ENEMY_BALANCE_BASE.scout;
  const diff = mode === 'duel' ? getDifficultyConfig('normal') : getDifficultyConfig(difficultyId);
  const stageScale = mode === 'duel' ? 1.0 : getStageScaling(stageId, endlessWave);

  // Bosses gain slight, predictable phase escalation (+10% Phase 2, +18% Phase 3)
  const phaseMult = spec.isBoss && bossPhase > 1 ? (bossPhase === 2 ? 1.1 : 1.18) : 1.0;
  const rawTotal = spec.baseDmg * diff.dmgMult * stageScale * phaseMult;
  const maxCap = spec.isBoss ? BALANCE_LIMITS.maxBossDamage : BALANCE_LIMITS.maxEnemyDamage;
  const totalVolleyDmg = clampVal(Math.round(rawTotal), BALANCE_LIMITS.minDamage, maxCap);

  const bolts = Math.max(1, splitBolts || 1);
  const perBolt = Math.max(1, Math.round(totalVolleyDmg / bolts));
  return {
    totalVolleyDmg,
    perBolt,
    bolts,
    baseDmg: spec.baseDmg,
    diffMult: diff.dmgMult,
    stageScale: Number(stageScale.toFixed(3))
  };
}

export function calculateEnemyHP({
  enemyType,
  difficultyId = 'normal',
  stageId = 1,
  endlessWave = 0,
  mode = 'campaign'
}) {
  const spec = ENEMY_BALANCE_BASE[enemyType] || ENEMY_BALANCE_BASE.scout;
  const diff = mode === 'duel' ? getDifficultyConfig('normal') : getDifficultyConfig(difficultyId);
  const stageScale = mode === 'duel' ? 1.0 : (1 + ((clampVal(stageId, 1, 90) - 1) / 89) * 0.25 + (endlessWave ? endlessWave * 0.06 : 0));
  return Math.max(1, Math.round(spec.baseHp * diff.hpMult * stageScale));
}

export function calculateAttackCooldown({
  enemyType,
  difficultyId = 'normal',
  stageId = 1,
  mode = 'campaign',
  staggerIndex = 0
}) {
  const spec = ENEMY_BALANCE_BASE[enemyType] || ENEMY_BALANCE_BASE.scout;
  const diff = mode === 'duel' ? getDifficultyConfig('normal') : getDifficultyConfig(difficultyId);
  const stageSpeedup = mode === 'duel' ? 1.0 : (1 - ((clampVal(stageId, 1, 90) - 1) / 89) * 0.14);
  const baseCd = Math.round(spec.baseCooldown * diff.rateMult * stageSpeedup);
  const clampedCd = clampVal(baseCd, BALANCE_LIMITS.minCooldownFrames, BALANCE_LIMITS.maxCooldownFrames);
  // Stagger initial timers so all enemies never fire on the exact same frame
  const initialDelay = Math.round(clampedCd * (0.65 + (staggerIndex % 4) * 0.22));
  return { cooldown: clampedCd, initialDelay };
}

export function calculateStageEnemyCount(stageId, isBoss, difficultyId = 'normal', endlessWave = 0) {
  const diff = getDifficultyConfig(difficultyId);
  if (isBoss) {
    const bossBase = 6 + Math.floor(stageId / 18);
    return clampVal(bossBase + diff.enemyCountDelta, 5, BALANCE_LIMITS.maxActiveEnemies);
  }
  const base = 6 + Math.floor((stageId - 1) / 6) + (endlessWave ? Math.floor(endlessWave / 1.5) : 0);
  return clampVal(base + diff.enemyCountDelta, 4, BALANCE_LIMITS.maxActiveEnemies);
}

export function getBalancedProjectileSpeed(isBoss, difficultyId = 'normal') {
  const diff = getDifficultyConfig(difficultyId);
  const base = isBoss ? 10.6 : 9.4;
  const mod = diff.id === 'easy' ? 0.88 : diff.id === 'hard' ? 1.06 : diff.id === 'extreme' ? 1.12 : 1.0;
  return clampVal(base * mod, 7.5, BALANCE_LIMITS.maxProjectileSpeed);
}

export function getSafeSpawnX(rawX) {
  return clampVal(rawX, BALANCE_LIMITS.minSpawnX, BALANCE_LIMITS.maxSpawnX);
}
