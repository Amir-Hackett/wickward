// Landing a blow, both ways. A shade in the dark cannot be cut (unless the blade sears shades); Wick's
// coat takes its share of every hit; every hit to Wick is flame lost.
import { MONSTER_KINDS } from '../monsters/bestiary.js';
import { killMonster } from '../monsters/monster-death.js';
import { scorchFlame, feedFlame } from '../flame/flame-is-life.js';
import { isLitAt } from '../light/in-light.js';
import { knockback } from './knockback.js';
import { addFx } from '../render/fx-queue.js';
import { besideBody } from '../render/clear-of-bodies.js';

export function strikeMonster(state, m, amount, fromX, fromY, push) {
  if (m.dead) return false;
  if (m.kind === 'shade' && !state.stats.shadeSear && !isLitAt(state, m.x, m.y)) {
    addFx(state, { type: 'text', x: m.x, y: m.y - 20, text: 'passes through the dark', color: '#b9a8ff', life: 0.9 });
    state.events.push('miss');
    return false;
  }
  const dealt = Math.max(1, Math.round(amount));
  m.hp -= dealt;
  m.hurt = 0.18;
  m.awake = true;
  if (!MONSTER_KINDS[m.kind].heavy) knockback(m, fromX, fromY, push);
  addFx(state, { type: 'number', ...besideBody(state, m, false), text: String(dealt), color: state.hero.flaring ? '#fff2b0' : '#ffd28a', big: state.hero.flaring || m.hp <= 0, life: 0.8 });
  addFx(state, { type: 'hit', x: m.x, y: m.y, angle: Math.atan2(m.y - fromY, m.x - fromX), life: 0.25 });
  if (state.stats.kindle > 0) feedFlame(state.hero, state.stats.kindle);
  state.events.push('blade-hit');
  if (m.hp <= 0) killMonster(state, m);
  return true;
}

export function hurtHero(state, amount, cause, fromX, fromY, push = 160) {
  const h = state.hero;
  if (h.iframes > 0 || state.over) return 0;
  let a = amount * (1 - state.stats.guard);
  if (cause === 'Mothling') a *= 1 - state.stats.mothWard;
  a = Math.max(1, Math.round(a));
  h.iframes = 0.45;
  h.hurt = 0.25;
  knockback(h, fromX, fromY, push);
  addFx(state, { type: 'number', ...besideBody(state, h, true), text: `−${a}`, color: '#ff6a5a', big: true, life: 0.9 });
  state.shake = Math.min(10, state.shake + a * 0.6);
  state.events.push('hero-hurt');
  scorchFlame(state, a, cause);
  return a;
}
