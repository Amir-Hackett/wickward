// A tallow rat: a fat cream body, pink ears and a long wick of a tail, flattening as it crouches.
import { brightEyes } from './bright-eyes.js';

export function drawTallowRat(ctx, m, x, y, crouch) {
  // Crouching for the leap, the rat flattens and stretches.
  const s = 1 - crouch * 0.25;
  ctx.strokeStyle = '#3a2418';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 3);
  ctx.quadraticCurveTo(x - 20, y + 10, x - 24, y);
  ctx.stroke();
  ctx.fillStyle = '#f0d9a8';
  ctx.beginPath();
  ctx.ellipse(x, y + 1, 12 / s, 8 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f39aa6';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(x + 6 + side * 4, y - 7 * s, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#e8a0a8';
  ctx.beginPath();
  ctx.arc(x + 13 / s, y + 1, 2.5, 0, Math.PI * 2);
  ctx.fill();
  brightEyes(ctx, x + 6, y - 2 * s, 3.5, 2.4, '#ffdf5a');
}
