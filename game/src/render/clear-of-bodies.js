// Floating words (a draught's cost, a pickup, a melted seal) never sit across Wick's flame or a
// monster: each is lifted, step by step, until its box is clear of every body in view. Numbers struck
// from a body float beside it rather than over its face.
import { MONSTER_KINDS } from '../monsters/bestiary.js';

/** Wick's box reaches up past its flame. */
const HERO_BOX = { left: 16, right: 16, up: 62, down: 14 };
const STEP_UP = 10;

/** How far a monster's drawn art reaches from its centre: 1.75 times its body, a guardian's 2.1. */
export const bodyArtReach = (m) => m.half * (MONSTER_KINDS[m.kind]?.boss ? 2.2 : 1.85);

/** Where a number struck from a body floats: beside it, on whichever side is clear of other bodies. */
export function besideBody(state, body, isHero) {
  const reach = isHero ? HERO_BOX.right : bodyArtReach(body);
  const y = isHero ? body.y - 34 : body.y - body.half * 0.6;
  // Right, then left, then above, stepping farther out: the first spot whose number box is clear of
  // every other body and of the numbers already in the air.
  const spots = [];
  for (const out of [0, 34, 68]) {
    spots.push({ x: body.x + reach + 22 + out, y }, { x: body.x - reach - 22 - out, y });
    spots.push({ x: body.x, y: body.y - (isHero ? HERO_BOX.up : reach * 1.4) - 8 - out });
  }
  const others = bodies(state).filter((b) => b.of !== body).concat(state.fx
    .filter((f) => f.type === 'number')
    .map((f) => ({ x0: f.x - 20, x1: f.x + 20, y0: f.y - 50, y1: f.y + 4 })));
  // Where no spot is wholly clear, the one that crosses the fewest bodies and numbers.
  const crossed = (p) => others.filter((b) => p.x + 20 > b.x0 && p.x - 20 < b.x1 && p.y + 4 > b.y0 && p.y - 50 < b.y1).length;
  let best = spots[0];
  let fewest = Infinity;
  for (const p of spots) {
    const n = crossed(p);
    if (n < fewest) [best, fewest] = [p, n];
    if (n === 0) break;
  }
  return best;
}
const MOST_STEPS = 12;

function bodies(state) {
  const h = state.hero;
  const list = [{ of: h, x0: h.x - HERO_BOX.left, x1: h.x + HERO_BOX.right, y0: h.y - HERO_BOX.up, y1: h.y + HERO_BOX.down }];
  for (const m of state.monsters) {
    if (m.dead) continue;
    // The box follows the art, which is drawn larger than the body, and a guardian's larger still.
    const r = bodyArtReach(m);
    list.push({ of: m, x0: m.x - r, x1: m.x + r, y0: m.y - r * 1.4, y1: m.y + r });
  }
  return list;
}

/** The world y at which a word `w` px wide and `hgt` px tall, centred on x, clears every body, and
 *  every box in `placed` (words already set this frame). The word's own box is added to `placed`. */
export function clearY(state, x, y, w, hgt, placed = []) {
  const list = bodies(state).concat(placed);
  let ty = y;
  for (let i = 0; i < MOST_STEPS; i++) {
    const hit = list.find((b) => x + w / 2 > b.x0 && x - w / 2 < b.x1 && ty > b.y0 && ty - hgt < b.y1);
    if (!hit) break;
    ty = Math.min(ty - STEP_UP, hit.y0 - 2);
  }
  placed.push({ x0: x - w / 2, x1: x + w / 2, y0: ty - hgt, y1: ty + 2 });
  return ty;
}
