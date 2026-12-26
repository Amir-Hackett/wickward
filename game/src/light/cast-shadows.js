// Long shadows: every candle-pillar, prop and monster in a flame's reach throws a soft shadow straight
// away from that flame, fading as it stretches. Wick throws one too, away from every sconce. Each
// shadow is cut from its own light only, so a second light can still fill it from the other side.

/** How far a shadow stretches, as a share of the distance left to the light's edge. */
const SHADOW_REACH = 0.9;
/** How dark a shadow is right at the foot of what throws it (1 cuts the light out entirely). */
const SHADOW_DEPTH = 0.95;
/** How much wider a shadow grows over its length than the thing that throws it. */
const SHADOW_SPREAD = 1.9;

/** Everything that stands in the light: props, awake monsters, and Wick when the light is not its own. */
export function shadowCasters(state, ownLight) {
  const list = [];
  for (const p of state.floor.props) list.push({ x: p.x, y: p.y + 4, r: p.r });
  for (const m of state.monsters) if (!m.dead) list.push({ x: m.x, y: m.y + m.half * 0.4, r: m.half * 0.9 });
  if (!ownLight) list.push({ x: state.hero.x, y: state.hero.y + 6, r: 9 });
  return list;
}

/** Cuts each caster's shadow out of a light already drawn into `g` (in world units). */
export function cutShadows(g, L, casters) {
  g.save();
  g.globalCompositeOperation = 'destination-out';
  for (const c of casters) {
    const dx = c.x - L.x;
    const dy = c.y - L.y;
    const d = Math.hypot(dx, dy);
    if (d < c.r + 4 || d > L.radius) continue;
    const ux = dx / d;
    const uy = dy / d;
    const len = (L.radius - d) * SHADOW_REACH + c.r;
    const px = -uy * c.r;
    const py = ux * c.r;
    const ex = c.x + ux * len;
    const ey = c.y + uy * len;
    const grad = g.createLinearGradient(c.x, c.y, ex, ey);
    grad.addColorStop(0, `rgba(0,0,0,${SHADOW_DEPTH})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(c.x + px, c.y + py);
    g.lineTo(ex + px * SHADOW_SPREAD, ey + py * SHADOW_SPREAD);
    g.lineTo(ex - px * SHADOW_SPREAD, ey - py * SHADOW_SPREAD);
    g.lineTo(c.x - px, c.y - py);
    g.closePath();
    g.fill();
  }
  g.restore();
}
