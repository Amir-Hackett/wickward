// Soot crawlers skitter in fast and bite; a bite soots Wick's glass and dims its light for four seconds.
import { angleTo, dist } from '../core/geometry.js';
import { beginWindup } from './telegraph.js';
import { chaseHero } from './steer.js';

export const SOOT_SECONDS = 4;
const BITE_RANGE = 36;

export function sootCrawlerTurn(state, m, dt) {
  const h = state.hero;
  const d = dist(m.x, m.y, h.x, h.y);
  if (d < BITE_RANGE && m.cool <= 0) {
    const a = angleTo(m.x, m.y, h.x, h.y);
    beginWindup(state, m, { type: 'circle', x: m.x + Math.cos(a) * 14, y: m.y + Math.sin(a) * 14, r: 24 }, 0.35, 1.1);
    return;
  }
  chaseHero(state, m, m.speed, dt);
}

export function sootCrawlerStrike(state, m, hit) {
  if (hit) state.hero.soot = SOOT_SECONDS;
}
