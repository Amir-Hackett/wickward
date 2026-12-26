// Every light burning this frame: Wick (its radius is its flame), each lit sconce, each spark, and
// the Last Wick once lit. Sconce shadows are cast once and kept until a door or a sconce changes.
import { castVisibility } from './cast-visibility.js';
import { flicker } from './flicker.js';
import { SCONCE_RADIUS } from '../flame/light-a-sconce.js';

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
    core: h.flaring ? 'rgba(255,250,225,1)' : 'rgba(255,232,180,1)',
    mid: h.flaring ? 'rgba(255,200,120,0.85)' : 'rgba(255,160,70,0.7)',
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
    lights.push({ x: s.x, y: s.y - 14, radius: SCONCE_RADIUS * flicker(state.time, s.id), points, core: 'rgba(255,215,150,0.95)', mid: 'rgba(220,110,50,0.55)' });
  }
  for (const s of state.sparks) {
    lights.push({ x: s.x, y: s.y, radius: 80, points: castVisibility(f, s.x, s.y, 80, 48), core: 'rgba(255,240,190,0.9)', mid: 'rgba(255,150,60,0.5)' });
  }
  if (f.altarLit) {
    lights.push({ x: f.stairs.x, y: f.stairs.y - 20, radius: 520, points: castVisibility(f, f.stairs.x, f.stairs.y, 520, 240), core: 'rgba(255,250,230,1)', mid: 'rgba(255,190,100,0.8)' });
  }
  return lights;
}
