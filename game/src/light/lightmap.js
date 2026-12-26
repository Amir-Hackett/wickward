// The light map: a dark wash over the whole view, with each light added inside its own shadow
// polygon and falling off with distance, then multiplied over the scene. What no light reaches
// stays as dim memory, or black if never seen.
import { VIEW_W, VIEW_H, ZOOM, TILE } from '../core/tuning.js';
import { stopsLight } from '../floor/tile-kinds.js';
import { shadowCasters, cutShadows } from './cast-shadows.js';

const SCALE = 0.5;
const RESULTS_AMBIENT = '#d8c8c8';
/** How far above the floor's own colour the brightest light can go. */
const LIGHT_RANGE = 1.6;
let canvas = null;

function lightCanvas() {
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = VIEW_W * SCALE;
    canvas.height = VIEW_H * SCALE;
  }
  return canvas;
}

let scratch = null;

function scratchCanvas() {
  if (!scratch) {
    scratch = document.createElement('canvas');
    scratch.width = VIEW_W * SCALE;
    scratch.height = VIEW_H * SCALE;
  }
  return scratch;
}

/** One light inside its wall-shadow polygon, falling off with distance; `after` runs in world units. */
function drawOneLight(g, L, cam, after) {
  g.save();
  g.scale(SCALE * ZOOM, SCALE * ZOOM);
  g.translate(-cam.x, -cam.y);
  g.save();
  g.beginPath();
  const p = L.points;
  g.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
  g.closePath();
  g.clip();
  const grad = g.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.radius);
  if (L.pool) {
    // Wick's own light: a hot core, a fast fall to amber, then a long dim rim to the edge of its reach.
    // The hot core keeps to about 120 px whatever the reach, so a big flame still has a pool and a rim.
    // A small flame keeps a bright pool nearly to its edge and then drops off, so its reach shows.
    const hot = Math.min(0.45, Math.max(0.12, 110 / L.radius));
    grad.addColorStop(0, L.core);
    grad.addColorStop(hot, L.core);
    grad.addColorStop(Math.min(0.8, hot * 1.9), L.mid);
    grad.addColorStop(Math.min(0.92, hot * 3.2), 'rgba(150,80,50,0.32)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
  } else if (L.sconce) {
    // A sconce: a small bright pool under its flame, then a short warm spill, so each reads on its own.
    grad.addColorStop(0, L.core);
    grad.addColorStop(0.14, L.core);
    grad.addColorStop(0.34, L.mid);
    grad.addColorStop(0.6, 'rgba(110,55,40,0.18)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
  } else {
    grad.addColorStop(0, L.core);
    grad.addColorStop(0.42, L.mid);
    grad.addColorStop(0.78, 'rgba(120,60,40,0.35)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
  }
  g.fillStyle = grad;
  g.fillRect(L.x - L.radius, L.y - L.radius, L.radius * 2, L.radius * 2);
  g.restore();
  if (after) after();
  g.restore();
}

/** How much light reaches the face of a prop that looks toward each light, walls blocking. */
function lightOnFace(state, p, lights) {
  let k = 0;
  for (const L of lights) {
    const d = Math.hypot(L.x - p.x, L.y - p.y);
    if (d > L.radius) continue;
    const fx = p.x + ((L.x - p.x) / d) * (p.r + 3);
    const fy = p.y + ((L.y - p.y) / d) * (p.r + 3);
    if (!wallsClear(state.floor, fx, fy, L.x, L.y)) continue;
    k += Math.pow(1 - d / L.radius, 0.8);
  }
  return Math.min(1, k);
}

function wallsClear(floor, x0, y0, x1, y1) {
  const steps = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 8);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (stopsLight(floor, Math.floor((x0 + (x1 - x0) * t) / TILE), Math.floor((y0 + (y1 - y0) * t) / TILE))) return false;
  }
  return true;
}

/** A standing prop is lit as a whole by the light at its foot, not cut by its own floor shadow. */
function lightStandingProps(g, state, cam, lights) {
  const f = state.floor;
  g.save();
  g.scale(SCALE * ZOOM, SCALE * ZOOM);
  g.translate(-cam.x, -cam.y);
  for (const p of f.props) {
    if (p.x < cam.x - 40 || p.y < cam.y - 40 || p.x > cam.x + VIEW_W / ZOOM + 40 || p.y > cam.y + VIEW_H / ZOOM + 60) continue;
    const k = lightOnFace(state, p, lights);
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = half(f.theme.ambient);
    g.beginPath();
    g.roundRect(p.x - p.r - 1, p.y + 6 - p.h - p.r * 0.5, p.r * 2 + 2, p.h + p.r * 0.9, p.r * 0.5);
    g.fill();
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = `rgba(255,205,150,${k * 0.6})`;
    g.fill();
  }
  g.restore();
}

export function drawLightmap(ctx, state, cam, lights) {
  const lc = lightCanvas();
  const g = lc.getContext('2d');
  g.globalCompositeOperation = 'source-over';
  // Once the run is over the dark lifts, so the room it ended in can be seen around the tally.
  // The map is kept at reduced strength, so where flames overlap the light can run up to 1.6 times the
  // floor's own colour: hot pools against a cool room, rather than one even wash.
  g.fillStyle = half(state.screen === 'results' ? RESULTS_AMBIENT : state.floor.theme.ambient);
  g.fillRect(0, 0, lc.width, lc.height);
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = 1 / LIGHT_RANGE;
  for (const L of lights) {
    if (L.shadows) {
      // A flame that throws shadows is drawn alone first, so its shadows cut only its own light.
      const s = scratchCanvas();
      const sg = s.getContext('2d');
      sg.clearRect(0, 0, s.width, s.height);
      drawOneLight(sg, L, cam, () => cutShadows(sg, L, shadowCasters(state, L.shadows === 'own')));
      g.drawImage(s, 0, 0);
    } else {
      drawOneLight(g, L, cam);
    }
  }
  g.globalAlpha = 1;
  lightStandingProps(g, state, cam, lights);
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lc, 0, 0, VIEW_W, VIEW_H);
  // The map was built at reduced strength; adding the lit world back over itself restores it, and
  // gives the flames their headroom.
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = LIGHT_RANGE - 1;
  ctx.drawImage(ctx.canvas, 0, 0, VIEW_W, VIEW_H);
  ctx.restore();
}

/** A colour scaled down by LIGHT_RANGE, for the reduced-strength light map. */
function half(hex) {
  const n = parseInt(hex.slice(1), 16);
  const k = (v) => Math.round(v / LIGHT_RANGE);
  return `rgb(${k(n >> 16)},${k((n >> 8) & 255)},${k(n & 255)})`;
}
