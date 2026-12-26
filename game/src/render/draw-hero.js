// Wick: a stub of cream wax on two small feet, eyes toward the aim, and on top the flame, which
// grows and shrinks with Wick's life and blazes white when flaring.
import { PALETTE } from './palette.js';
import { flicker } from '../light/flicker.js';

export function drawHero(ctx, state, cam) {
  const h = state.hero;
  ctx.save();
  ctx.translate(h.x - cam.x, h.y - cam.y);
  ctx.scale(HERO_ART_SCALE, HERO_ART_SCALE);
  drawWick(ctx, state, h);
  ctx.restore();
}

/** Wick is drawn more than half again larger than its body, so it reads first in any crowd; the
 *  guardians, at 2.1 times their larger bodies, still stand three and four times its size. */
const HERO_ART_SCALE = 1.6;

function drawWick(ctx, state, h) {
  const x = 0;
  const y = 0;
  const step = h.moving ? Math.sin(h.walk / 9) : 0;
  const share = h.flame / h.maxFlame;
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(x, y + 11, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6e5a44';
  ctx.fillRect(x - 7, y + 6 + Math.max(0, step) * 2, 5, 5);
  ctx.fillRect(x + 2, y + 6 + Math.max(0, -step) * 2, 5, 5);
  const blink = h.hurt > 0 && Math.floor(h.hurt * 30) % 2 === 0;
  ctx.fillStyle = blink ? '#ff8f7a' : PALETTE.wax;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - 9, y - 14, 18, 23, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.waxShade;
  ctx.fillRect(x + 3, y - 12, 4, 19);
  ctx.fillStyle = PALETTE.wax;
  ctx.beginPath();
  ctx.ellipse(x - 5, y - 13, 4, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 4, y - 13, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  const ex = Math.cos(h.aim) * 2.5;
  const ey = Math.sin(h.aim) * 1.5;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(x - 5 + ex, y - 6 + ey, 3, 4);
  ctx.fillRect(x + 2 + ex, y - 6 + ey, 3, 4);
  ctx.strokeStyle = '#2b1d12';
  ctx.beginPath();
  ctx.moveTo(x, y - 14);
  ctx.lineTo(x, y - 19);
  ctx.stroke();
  const k = flicker(state.time, 0) * (h.flaring ? 1.6 : 1);
  const fh = (8 + 14 * share) * k;
  const fw = (4 + 4 * share) * k;
  ctx.fillStyle = h.flaring ? '#ffe7a8' : PALETTE.flame;
  ctx.beginPath();
  ctx.moveTo(x, y - 19 - fh);
  ctx.quadraticCurveTo(x + fw * 1.4, y - 19 - fh * 0.3, x, y - 17);
  ctx.quadraticCurveTo(x - fw * 1.4, y - 19 - fh * 0.3, x, y - 19 - fh);
  ctx.fill();
  ctx.fillStyle = PALETTE.flameCore;
  ctx.beginPath();
  ctx.ellipse(x, y - 21 - fh * 0.15, fw * 0.4, fh * 0.28, 0, 0, Math.PI * 2);
  ctx.fill();
}
