// The light map: a dark wash over the whole view, with each light added inside its own shadow
// polygon and falling off with distance, then multiplied over the scene. What no light reaches
// stays as dim memory, or black if never seen.
import { VIEW_W, VIEW_H, ZOOM } from '../core/tuning.js';

const SCALE = 0.5;
let canvas = null;

function lightCanvas() {
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = VIEW_W * SCALE;
    canvas.height = VIEW_H * SCALE;
  }
  return canvas;
}

export function drawLightmap(ctx, state, cam, lights) {
  const lc = lightCanvas();
  const g = lc.getContext('2d');
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = state.floor.theme.ambient;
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
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lc, 0, 0, VIEW_W, VIEW_H);
  ctx.restore();
}
