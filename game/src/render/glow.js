// Bloom on top of the light map: a warm halo round every flame and embers rising from Wick, so the
// brightest things burn through the dark.
import { flicker } from '../light/flicker.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';
import { flameRadius } from '../flame/flame-is-life.js';
import { FLARE } from '../flame/flare.js';
import { SCONCE_RADIUS } from '../flame/light-a-sconce.js';

function halo(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** How warm the floor reads under a flame: an amber wash over the pool, strongest at its heart, so
 *  the light of a flame stands off the cool stone of every floor instead of only brightening it. */
export const WARM_WASH = 0.9;

function warmWash(ctx, state, cam) {
  const h = state.hero;
  const r = flameRadius(h, state.stats, FLARE.radiusMul) * 1.25;
  const sc = state.floor.theme.sconce;
  const pools = [{ x: h.x, y: h.y, r, c: '255,170,90' }];
  for (const s of state.floor.sconces) if (s.lit) pools.push({ x: s.x, y: s.y, r: SCONCE_RADIUS * 0.6, c: sc });
  ctx.save();
  // First the cool of the stone is drawn out under the flame, then amber is laid in.
  const pool = (p, a) => {
    const g = ctx.createRadialGradient(p.x - cam.x, p.y - cam.y, 0, p.x - cam.x, p.y - cam.y, p.r);
    g.addColorStop(0, `rgba(${p.c},${a})`);
    g.addColorStop(0.6, `rgba(${p.c},${a * 0.75})`);
    g.addColorStop(1, `rgba(${p.c},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(p.x - cam.x - p.r, p.y - cam.y - p.r, p.r * 2, p.r * 2);
  };
  ctx.globalCompositeOperation = 'multiply';
  for (const p of pools) pool(p, WARM_WASH * 0.4);
  ctx.globalCompositeOperation = 'lighter';
  // A sconce already burns bright in the light map, so it adds only a little; Wick's pool adds more.
  for (const p of pools) pool({ ...p, c: p.c === sc ? sc : '255,130,30' }, WARM_WASH * (p.c === sc ? 0.1 : 0.32));
  ctx.restore();
}

export function drawGlow(ctx, state, cam) {
  const h = state.hero;
  if (state.stats) warmWash(ctx, state, cam);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const share = h.flame / h.maxFlame;
  halo(ctx, h.x - cam.x, h.y - cam.y - 28, (26 + 30 * share) * (h.flaring ? 1.8 : 1), h.flaring ? 'rgba(255,230,160,0.55)' : 'rgba(255,170,80,0.38)');
  const sc = state.floor.theme.sconce;
  for (const s of state.floor.sconces) if (s.lit) halo(ctx, s.x - cam.x, s.y - cam.y - 20, 30 * flicker(state.time, s.id), `rgba(${sc},0.5)`);
  for (const s of state.sparks) halo(ctx, s.x - cam.x, s.y - cam.y, 16, 'rgba(255,220,150,0.8)');
  const embers = h.flaring ? 14 : 6;
  for (let i = 0; i < embers; i++) {
    const life = (state.time * 0.9 + i / embers) % 1;
    const ex = h.x - cam.x + Math.sin(i * 12.9 + state.time * 2) * (6 + life * 16);
    const ey = h.y - cam.y - 30 - life * 46;
    ctx.fillStyle = `rgba(255,${150 + i * 6},70,${(1 - life) * 0.9})`;
    ctx.fillRect(ex, ey, 2, 2);
  }
  ctx.restore();
}

/** An awake monster wears a rim of its own colour over the light map, so it stands off any floor. */
export function drawMonsterRims(ctx, state, cam) {
  const f = state.floor;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const m of state.monsters) {
    if (m.dead || !m.awake || !f.seen[Math.floor(m.y / 32) * f.w + Math.floor(m.x / 32)]) continue;
    const def = MONSTER_KINDS[m.kind];
    const n = parseInt(def.glow.slice(1), 16);
    const c = `${n >> 16},${(n >> 8) & 255},${n & 255}`;
    const r = m.half * (def.boss ? 2.6 : 2.2);
    halo(ctx, m.x - cam.x, m.y - cam.y - m.half * 0.4, r, `rgba(${c},${def.boss ? 0.3 : 0.22})`);
  }
  ctx.restore();
}

const LOOT_GLOW = { wick: '255,170,70', coat: '255,236,190', chimney: '150,225,255', charm: '255,215,100', use: '230,140,255', drip: '255,200,90' };

/** Loot burns faintly through the dark: a coloured pool and a thin rising beam, by what kind of thing it is. */
export function drawLootGlow(ctx, state, cam) {
  const f = state.floor;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const l of state.loot) {
    if (!f.seen[Math.floor(l.y / 32) * f.w + Math.floor(l.x / 32)]) continue;
    const c = LOOT_GLOW[l.item.slot] ?? '255,220,150';
    const x = l.x - cam.x;
    const y = l.y - cam.y;
    const pulse = 0.75 + 0.25 * Math.sin(state.time * 4 + l.x);
    const small = l.item.slot === 'drip';
    halo(ctx, x, y, small ? 14 : 24, `rgba(${c},${0.45 * pulse})`);
    if (small) continue;
    const beam = ctx.createLinearGradient(0, y, 0, y - 48);
    beam.addColorStop(0, `rgba(${c},${0.5 * pulse})`);
    beam.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = beam;
    ctx.fillRect(x - 3, y - 48, 6, 48);
  }
  ctx.restore();
}

/** Eyes in the dark: a monster beyond the light still shows two points, so the dark is never empty. */
export function drawEyesInDark(ctx, state, cam) {
  const h = state.hero;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const m of state.monsters) {
    const d = Math.hypot(m.x - h.x, m.y - h.y);
    if (d < state.heroRadius * 0.8 || d > 620 || m.lit) continue;
    const x = m.x - cam.x;
    const y = m.y - cam.y - m.half * 0.6;
    ctx.fillStyle = m.kind === 'shade' ? 'rgba(190,233,255,0.9)' : 'rgba(255,120,80,0.75)';
    ctx.fillRect(x - 4, y, 2.5, 2.5);
    ctx.fillRect(x + 2, y, 2.5, 2.5);
  }
  ctx.restore();
}
