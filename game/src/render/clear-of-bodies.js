// Floating words (a draught's cost, a pickup, a melted seal) never sit across Wick's flame or a
// monster: each is lifted, step by step, until its box is clear of every body in view.

/** Wick's box reaches up past its flame. */
const HERO_BOX = { left: 16, right: 16, up: 62, down: 14 };
const STEP_UP = 10;
const MOST_STEPS = 12;

function bodies(state) {
  const h = state.hero;
  const list = [{ x0: h.x - HERO_BOX.left, x1: h.x + HERO_BOX.right, y0: h.y - HERO_BOX.up, y1: h.y + HERO_BOX.down }];
  for (const m of state.monsters) {
    if (m.dead) continue;
    const r = m.half * 1.6;
    list.push({ x0: m.x - r, x1: m.x + r, y0: m.y - r * 1.4, y1: m.y + r });
  }
  return list;
}

/** The world y at which a word `w` px wide and `hgt` px tall, centred on x, clears every body. */
export function clearY(state, x, y, w, hgt) {
  const list = bodies(state);
  let ty = y;
  for (let i = 0; i < MOST_STEPS; i++) {
    const hit = list.find((b) => x + w / 2 > b.x0 && x - w / 2 < b.x1 && ty > b.y0 && ty - hgt < b.y1);
    if (!hit) break;
    ty = Math.min(ty - STEP_UP, hit.y0 - 2);
  }
  return ty;
}
