// The light map: a dark wash over the whole view, with each light added inside its own shadow
// polygon and falling off with distance, then multiplied over the scene. What no light reaches
// stays as dim memory, or black if never seen.
import { VIEW_W, VIEW_H, ZOOM, TILE } from '../core/tuning.js';
import { stopsLight } from '../floor/tile-kinds.js';

const SCALE = 0.5;
const RESULTS_AMBIENT = '#d8c8c8';
let canvas = null;

function lightCanvas() {
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = VIEW_W * SCALE;
    canvas.height = VIEW_H * SCALE;
  }
  return canvas;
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
    g.fillStyle = f.theme.ambient;
    g.beginPath();
    g.roundRect(p.x - p.r - 1, p.y + 6 - p.h - p.r * 0.5, p.r * 2 + 2, p.h + p.r * 0.9, p.r * 0.5);
    g.fill();
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = `rgba(255,205,150,${k})`;
    g.fill();
  }
  g.restore();
}

export function drawLightmap(ctx, state, cam, lights) {
  const lc = lightCanvas();
  const g = lc.getContext('2d');
  g.globalCompositeOperation = 'source-over';
  // Once the run is over the dark lifts, so the room it ended in can be seen around the tally.
  g.fillStyle = state.screen === 'results' ? RESULTS_AMBIENT : state.floor.theme.ambient;
  g.fillRect(0, 0, lc.width, lc.height);
  g.globalCompositeOperation = 'lighter';
  for (const L of lights) {
    g.save();
    g.scale(SCALE * ZOOM, SCALE * ZOOM);
    g.translate(-cam.x, -cam.y);
    g.beginPath();
    const p = L.points;
    g.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
    g.closePath();
    g.clip();
    const grad = g.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.radius);
    grad.addColorStop(0, L.core);
    grad.addColorStop(0.42, L.mid);
    grad.addColorStop(0.78, 'rgba(120,60,40,0.35)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(L.x - L.radius, L.y - L.radius, L.radius * 2, L.radius * 2);
    g.restore();
  }
  lightStandingProps(g, state, cam, lights);
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lc, 0, 0, VIEW_W, VIEW_H);
  ctx.restore();
}
