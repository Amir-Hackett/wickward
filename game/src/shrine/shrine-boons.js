// What the stair shrine offers between floors, each with its price: drippings, or something worse.
import { makeConsumable } from '../gear/consumables.js';

export const SHRINE_BOONS = [
  { key: 'thicker', name: 'A Thicker Wick', text: '+12 max flame', price: 20, apply: (s) => { s.hero.maxFlame += 12; s.hero.flame += 12; } },
  { key: 'redip', name: 'Re-dip the Blade', text: '+3 blade damage', price: 18, apply: (s) => s.hero.boons.push({ dmg: 3 }) },
  { key: 'rest', name: 'Rest in Warm Wax', text: 'flame to full; 6 more monster points below', price: 0, apply: (s) => { s.hero.flame = s.hero.maxFlame; s.extraBudget += 6; } },
  { key: 'sell', name: 'Melt Down Your Light', text: '+25 drippings; −10 max flame', price: -25, apply: (s) => { s.hero.maxFlame = Math.max(40, s.hero.maxFlame - 10); s.hero.flame = Math.min(s.hero.flame, s.hero.maxFlame); } },
  { key: 'glaze', name: 'Glaze the Coat', text: '+6% guard against every hit', price: 16, apply: (s) => s.hero.boons.push({ guard: 0.06 }) },
  { key: 'glass', name: 'Clear the Glass', text: '+20% draught guard', price: 12, apply: (s) => s.hero.boons.push({ draughtGuard: 0.2 }) },
  { key: 'lumps', name: 'Two Tallow Lumps', text: '2 × +30 flame, in the pack', price: 14, apply: (s) => { s.hero.pack.push(makeConsumable('tallow')); s.hero.pack.push(makeConsumable('tallow')); } },
];
