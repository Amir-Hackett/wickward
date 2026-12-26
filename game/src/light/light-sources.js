// Every light burning this frame: Wick (its radius is its flame), each lit sconce, each spark, and
// the Last Wick once lit. Sconce shadows are cast once and kept until a door or a sconce changes.
// Wick and the sconces also throw long shadows from everything standing in their light.
import { castVisibility } from './cast-visibility.js';
import { flicker } from './flicker.js';
import { SCONCE_RADIUS } from '../flame/light-a-sconce.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';
import { TILE, VIEW_W, VIEW_H, ZOOM } from '../core/tuning.js';

export const MONSTER_LIGHT = 64;
export const BOSS_LIGHT = 120;
export const LOOT_LIGHT = 52;
export const FORGE_LIGHT = 130;

function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

const sconceCache = new Map();

export function gatherLights(state, cam) {
  const h = state.hero;
  const f = state.floor;
  const lights = [];
  const k = flicker(state.time, 0);
  const guttering = h.flame < h.maxFlame * 0.22;
  const radius = state.heroRadius * (guttering ? 0.85 + 0.15 * Math.sin(state.time * 23) : k);
  lights.push({
    x: h.x, y: h.y - 18, radius,
    points: castVisibility(f, h.x, h.y - 8, radius, 240),
    core: h.flaring ? 'rgba(255,232,180,1)' : 'rgba(255,212,140,1)',
    mid: h.flaring ? 'rgba(255,170,90,0.95)' : 'rgba(255,140,60,0.9)',
    shadows: 'own',
    pool: true,
  });
  for (const s of f.sconces) {
    if (!s.lit) continue;
    if (s.x < cam.x - SCONCE_RADIUS || s.x > cam.x + 1280 + SCONCE_RADIUS || s.y < cam.y - SCONCE_RADIUS || s.y > cam.y + 720 + SCONCE_RADIUS) continue;
    const key = `${f.number}:${s.id}:${f.doorsVersion}:${state.seed}`;
    let points = sconceCache.get(key);
    if (!points) {
      if (sconceCache.size > 400) sconceCache.clear();
      points = castVisibility(f, s.x, s.y + 4, SCONCE_RADIUS, 120);
      sconceCache.set(key, points);
    }
    // Each floor's candles burn their own colour: honey, copper-green, lilac, ice, kiln-orange, brass.
    const c = f.theme.sconce;
    lights.push({ x: s.x, y: s.y - 14, radius: SCONCE_RADIUS * flicker(state.time, s.id), points, core: `rgba(${c},1)`, mid: `rgba(${c},0.6)`, shadows: true, sconce: true });
  }
  for (const s of state.sparks) {
    lights.push({ x: s.x, y: s.y, radius: 80, points: castVisibility(f, s.x, s.y, 80, 48), core: 'rgba(255,240,190,0.9)', mid: 'rgba(255,150,60,0.5)' });
  }
  // Awake monsters burn with their own colour, guardians brightest; loot on the floor glows softly.
  // Each casts its own shadows, but none outshines Wick.
  const onView = (x, y, r) => x > cam.x - r && x < cam.x + VIEW_W / ZOOM + r && y > cam.y - r && y < cam.y + VIEW_H / ZOOM + r;
  for (const m of state.monsters) {
    if (m.dead || !m.awake || !f.seen[Math.floor(m.y / TILE) * f.w + Math.floor(m.x / TILE)]) continue;
    const def = MONSTER_KINDS[m.kind];
    const r = def.boss ? BOSS_LIGHT : MONSTER_LIGHT;
    if (!onView(m.x, m.y, r)) continue;
    lights.push({ x: m.x, y: m.y, radius: r, points: castVisibility(f, m.x, m.y, r, 40), core: rgba(def.glow, def.boss ? 0.3 : 0.45), mid: rgba(def.glow, def.boss ? 0.1 : 0.2) });
  }
  for (const l of state.loot) {
    if (!onView(l.x, l.y, LOOT_LIGHT) || !f.seen[Math.floor(l.y / TILE) * f.w + Math.floor(l.x / TILE)]) continue;
    lights.push({ x: l.x, y: l.y, radius: LOOT_LIGHT, points: castVisibility(f, l.x, l.y, LOOT_LIGHT, 24), core: 'rgba(255,236,170,0.7)', mid: 'rgba(255,190,90,0.3)' });
  }
  for (const g of f.forges) {
    if (g.used || !onView(g.x, g.y, FORGE_LIGHT)) continue;
    lights.push({ x: g.x, y: g.y - 10, radius: FORGE_LIGHT * flicker(state.time, 7), points: castVisibility(f, g.x, g.y - 6, FORGE_LIGHT, 48), core: 'rgba(255,200,110,0.9)', mid: 'rgba(255,110,40,0.5)' });
  }
  if (f.altarLit) {
    lights.push({ x: f.stairs.x, y: f.stairs.y - 20, radius: 520, points: castVisibility(f, f.stairs.x, f.stairs.y, 520, 240), core: 'rgba(255,250,230,1)', mid: 'rgba(255,190,100,0.8)' });
  }
  return lights;
}
