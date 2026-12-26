// The numbers behind a choice: what the candle's fight would be if it wore this piece instead. Only
// the numbers that would change are listed, each marked better or worse.
import { wornStats } from './gear-stats.js';

const ROWS = [
  ['dmg', 'blade damage', 1], ['reach', 'reach px', 0], ['arc', 'arc °', 0], ['swing', 'secs / swing', 2],
  ['guard', 'guard %', 'pct'], ['radius', 'light px', 0], ['draughtGuard', 'draught guard %', 'pct'],
  ['speed', 'speed', 0], ['kindle', 'flame per hit', 0], ['mothWard', 'moth bites −%', 'pct'],
  ['flareDrainMul', 'flare drain ×', 2], ['shadeSear', 'cuts shades in dark', 0], ['sparkCostMul', 'spark cost ×', 2],
  ['sparkDmg', 'spark damage +', 0], ['knockMul', 'knock-back ×', 1],
];

export function compareGear(hero, item) {
  if (!item || item.slot === 'use' || item.slot === 'drip') return [];
  const now = wornStats(hero);
  const then = wornStats(hero, { ...hero.worn, [item.slot]: item });
  const rows = [];
  for (const [key, label, digits] of ROWS) {
    if (Math.abs(now[key] - then[key]) < 1e-6) continue;
    const show = (v) => (digits === 'pct' ? `${Math.round(v * 100)}` : v.toFixed(digits));
    rows.push({ label, now: show(now[key]), then: show(then[key]), better: (then[key] - now[key]) * (key.endsWith('Mul') || key === 'swing' ? -1 : 1) > 0 });
  }
  return rows;
}
