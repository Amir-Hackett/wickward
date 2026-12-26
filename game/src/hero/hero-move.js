// Moving Wick: eight ways at a steady pace, slower when guttering or weighed by a coat. Walking into
// a door opens it; walking into a seal shows its price.
import { HERO_SPEED, TILE } from '../core/tuning.js';
import { moveBody } from '../core/move-body.js';
import { DOOR, tileAt } from '../floor/tile-kinds.js';
import { gutterSpeedMul } from '../flame/guttering.js';
import { openDoor } from '../doors/door-draught.js';
import { sealCost } from '../doors/wax-seal.js';

function bumpDoor(state, bump) {
  if (!bump || tileAt(state.floor, bump.tx, bump.ty) !== DOOR) return;
  const door = state.floor.doors[state.floor.doorAt[bump.ty * state.floor.w + bump.tx]];
  if (door.sealed) state.prompt = { text: `Sealed vault: E to melt the seal (−${sealCost(state)} flame)`, x: (door.tx + 0.5) * TILE, y: door.ty * TILE };
  else openDoor(state, door);
}

export function moveHero(state, input, dt) {
  const h = state.hero;
  if (h.vx !== 0 || h.vy !== 0) {
    moveBody(state.floor, h, h.vx * dt, h.vy * dt);
    h.vx *= 0.8;
    h.vy *= 0.8;
    if (Math.abs(h.vx) + Math.abs(h.vy) < 8) { h.vx = 0; h.vy = 0; }
  }
  const len = Math.hypot(input.moveX, input.moveY);
  h.moving = len > 0 && !state.over;
  if (!h.moving) return;
  const speed = (HERO_SPEED + state.stats.speed) * gutterSpeedMul(h) * (h.swing ? 0.6 : 1) * (h.webbed > 0 ? 0.5 : 1);
  const bump = moveBody(state.floor, h, (input.moveX / len) * speed * dt, (input.moveY / len) * speed * dt);
  h.walk += dt * speed;
  bumpDoor(state, bump.bumpX);
  bumpDoor(state, bump.bumpY);
}
