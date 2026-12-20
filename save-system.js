/* === SKYFORCE: REBEL HEROES — UNIFIED SAVE, MISSIONS & PROGRESSION BRIDGE === */
import { normalizeDifficultyId } from './difficulty.js';

export const SAVE_STORAGE_KEY = 'skyforce_warfront_v3';

export const DAILY_MISSIONS = [
  { id: 'dm_kills',  name: 'Citadel Sweeper',   desc: 'Defeat 12 Warlord units today.',       metric: 'kills', target: 12, coins: 90,  xp: 80 },
  { id: 'dm_stages', name: 'Frontline Advance', desc: 'Clear 2 missions today.',           metric: 'wins',  target: 2,  coins: 120, xp: 100 },
  { id: 'dm_ults',   name: 'Rebel Heroes Surge',    desc: 'Activate 3 Hero Ultimates today.',  metric: 'ults',  target: 3,  coins: 100, xp: 90 }
];

export const WEEKLY_MISSIONS = [
  { id: 'wm_kills',  name: 'Doomhold Purge',    desc: 'Defeat 60 Warlord units this week.',   metric: 'kills', target: 60, coins: 340, xp: 260 },
  { id: 'wm_stages', name: 'Campaign Tactician',desc: 'Clear 8 missions this week.',       metric: 'wins',  target: 8,  coins: 420, xp: 320 },
  { id: 'wm_spin',   name: 'Vault Collector',   desc: 'Complete 5 Lucky Spins or Crates.', metric: 'pulls', target: 5,  coins: 300, xp: 240 }
];

const todayKey = () => new Date().toISOString().slice(0, 10);
const weekKey = () => {
  const d = new Date();
  const jan1 = new Date(d.getFullYear(), 0, 1);
  const wk = Math.ceil((((d - jan1) / 86400000) + jan1.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${String(wk).padStart(2, '0')}`;
};

export const SaveSystem = {
  _bridge: null,

  attach(bridge) {
    this._bridge = bridge;
    if (bridge?.Save?.d) {
      bridge.Save.d.diff = normalizeDifficultyId(bridge.Save.d.diff);
      this.ensureMissionTrackers(bridge.Save.d);
      bridge.Save.save();
    }
    return this;
  },

  ensureMissionTrackers(d) {
    const t = todayKey();
    const w = weekKey();
    if (!d.dailyMissions || d.dailyMissions.date !== t) {
      d.dailyMissions = { date: t, progress: { kills: 0, wins: 0, ults: 0 }, claimed: {} };
    }
    if (!d.weeklyMissions || d.weeklyMissions.week !== w) {
      d.weeklyMissions = { week: w, progress: { kills: 0, wins: 0, pulls: 0 }, claimed: {} };
    }
    return d;
  },

  recordEvent(metric, amount = 1) {
    const d = this._bridge?.Save?.d;
    if (!d) return;
    this.ensureMissionTrackers(d);
    if (metric in d.dailyMissions.progress) d.dailyMissions.progress[metric] += amount;
    if (metric in d.weeklyMissions.progress) d.weeklyMissions.progress[metric] += amount;
    this._bridge.Save.save();
  },

  claimMission(scope, id) {
    const d = this._bridge?.Save?.d;
    if (!d) return false;
    this.ensureMissionTrackers(d);
    const list = scope === 'weekly' ? WEEKLY_MISSIONS : DAILY_MISSIONS;
    const store = scope === 'weekly' ? d.weeklyMissions : d.dailyMissions;
    const m = list.find(x => x.id === id);
    if (!m || store.claimed[id]) return false;
    if ((store.progress[m.metric] || 0) < m.target) return false;
    store.claimed[id] = true;
    this._bridge.Save.addCoins(m.coins);
    this._bridge.Save.addXP(m.xp);
    this._bridge.Save.save();
    return m;
  },

  getMissionsSnapshot() {
    const d = this._bridge?.Save?.d;
    if (!d) return { daily: [], weekly: [] };
    this.ensureMissionTrackers(d);
    return {
      daily: DAILY_MISSIONS.map(m => ({
        ...m,
        current: Math.min(m.target, d.dailyMissions.progress[m.metric] || 0),
        claimed: !!d.dailyMissions.claimed[m.id]
      })),
      weekly: WEEKLY_MISSIONS.map(m => ({
        ...m,
        current: Math.min(m.target, d.weeklyMissions.progress[m.metric] || 0),
        claimed: !!d.weeklyMissions.claimed[m.id]
      }))
    };
  }
};
