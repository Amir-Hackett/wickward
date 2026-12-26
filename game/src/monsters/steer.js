// How monsters move: straight at Wick when they can see it, along the hunt field when they cannot,
// sliding along walls, and never piled on one another.
import { moveBody } from '../core/move-body.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { nextStepOnField } from './hunt-field.js';

export function stepToward(state, m, tx, ty, speed, dt, refuse) {
  const dx = tx - m.x;
  const dy = ty - m.y;
  const d = Math.hypot(dx, dy);
  if (d < 1) return d;
  const step = Math.min(d, speed * dt);
  const mx = (dx / d) * step;
  const my = (dy / d) * step;
  if (refuse && refuse(m.x + mx * 4, m.y + my * 4)) return d;
  moveBody(state.floor, m, mx, my);
  return d;
}

export function chaseHero(state, m, speed, dt, refuse) {
  const h = state.hero;
  if (lineOfSight(state.floor, m.x, m.y, h.x, h.y)) return stepToward(state, m, h.x, h.y, speed, dt, refuse);
  const next = nextStepOnField(state, m);
  if (next) stepToward(state, m, next.x, next.y, speed, dt, refuse);
  return Math.hypot(h.x - m.x, h.y - m.y);
}

/** Monsters keep half a body's room between them, so a crowd reads as many shapes, not one heap. */
const ROOM_BETWEEN = 1.5;

export function keepApart(state) {
  const list = state.monsters;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      if (a.dead || b.dead) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const gap = (a.half + b.half) * ROOM_BETWEEN - d;
      if (gap > 0) {
        moveBody(state.floor, a, (-dx / d) * gap * 0.5, (-dy / d) * gap * 0.5);
        moveBody(state.floor, b, (dx / d) * gap * 0.5, (dy / d) * gap * 0.5);
      }
    }
  }
}
