// The E key: pick up what lies close, melt a seal, light a sconce, pour at a forge, take the stair
// down, or light the Last Wick once the Hollow Bell is cracked, whichever is nearest to hand.
import { TILE } from '../core/tuning.js';
import { dist } from '../core/geometry.js';
import { addToPack } from '../gear/pack.js';
import { meltSeal } from '../doors/wax-seal.js';
import { lightSconce } from '../flame/light-a-sconce.js';
import { openShrine } from '../shrine/stair-shrine.js';
import { lightTheLastWick } from '../run/run-end.js';
import { pourAtForge } from '../rooms/wick-forge.js';
import { addFx } from '../render/fx-queue.js';

/** How close, in px, a thing must be for E to reach it. */
export const REACH = 44;

export function pickUp(state, loot) {
  const h = state.hero;
  if (!addToPack(h, loot.item)) {
    addFx(state, { type: 'text', x: h.x, y: h.y - 30, text: 'pack full: 1–8 to use, X to drop', color: '#ff9a7a', life: 1.2 });
    return false;
  }
  state.loot.splice(state.loot.indexOf(loot), 1);
  state.log.gearFound.push(loot.item.name);
  addFx(state, { type: 'text', x: h.x, y: h.y - 30, text: `+ ${loot.item.name}`, color: '#ffe3a0', life: 1.4 });
  state.events.push('pickup');
  return true;
}

export function interact(state) {
  const h = state.hero;
  const f = state.floor;
  const loot = state.loot.filter((l) => l.item.slot !== 'drip').sort((a, b) => dist(a.x, a.y, h.x, h.y) - dist(b.x, b.y, h.x, h.y))[0];
  if (loot && dist(loot.x, loot.y, h.x, h.y) < REACH) return pickUp(state, loot);
  for (const d of f.doors) if (d.sealed && dist((d.tx + 0.5) * TILE, (d.ty + 0.5) * TILE, h.x, h.y) < REACH + 6) return meltSeal(state, d);
  for (const s of f.sconces) if (!s.lit && dist(s.x, s.y, h.x, h.y) < REACH + 10) return lightSconce(state, s);
  for (const g of f.forges) if (dist(g.x, g.y, h.x, h.y) < REACH + 6) return pourAtForge(state, g);
  if (dist(f.stairs.x, f.stairs.y, h.x, h.y) < REACH) {
    if (f.danger.boss) return lightTheLastWick(state);
    return openShrine(state);
  }
  return false;
}
