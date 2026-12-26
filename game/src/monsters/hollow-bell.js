// The Hollow Bell hangs over the Last Wick. It slams where Wick stands, and every seventh second it
// tolls: a wide ring of sound that calls three mothlings out of its mouth.
import { dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';
import { makeMonster } from './spawn-monsters.js';

export const TOLL_EVERY = 7;

export function hollowBellTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  m.toll = (m.toll ?? TOLL_EVERY) - dt;
  if (m.toll <= 0) {
    m.toll = TOLL_EVERY;
    beginWindup(state, m, { type: 'circle', x: m.x, y: m.y, r: 170, dmgMul: 0.5, push: 300, toll: true }, 1.4, 1.2);
    return;
  }
  if (d < 130 && m.cool <= 0) {
    beginWindup(state, m, { type: 'circle', x: h.x, y: h.y, r: 78 }, 1.0, 1.9);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

/** The toll calls no more moths once this many are already alive. */
export const MOST_MOTHS = 12;

export function hollowBellStrike(state, m) {
  if (!m.attack.toll) return;
  const alive = state.monsters.filter((o) => !o.dead && o.kind === 'mothling').length;
  for (let i = 0; i < Math.min(3, MOST_MOTHS - alive); i++) {
    const a = (i / 3) * Math.PI * 2 + state.time;
    const moth = makeMonster(state, 'mothling', m.x + Math.cos(a) * 30, m.y + Math.sin(a) * 30);
    moth.awake = true;
    state.monsters.push(moth);
  }
}
