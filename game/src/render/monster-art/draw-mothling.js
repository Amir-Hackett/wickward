// A mothling: rust-orange wings beating fast around a small furred body, with dark eye-spots on the
// wings and two bright yellow eyes, so a swarm reads as many separate moths, even beside their queen.
import { brightEyes } from './bright-eyes.js';

export function drawMothling(ctx, m, x, y, t) {
  const flap = Math.abs(Math.sin(t * 22 + m.id));
  const open = 0.45 + flap * 0.55;
  ctx.strokeStyle = '#2e1608';
  ctx.lineWidth = 1.6;
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#e0873a';
    ctx.beginPath();
    ctx.ellipse(x + side * 8, y - 2, 10 * open, 7, side * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // The hind wings, smaller and darker, so the moth reads as a moth even at thumbnail size.
    ctx.fillStyle = '#a5481e';
    ctx.beginPath();
    ctx.ellipse(x + side * 6, y + 5, 6 * open, 5, -side * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3a1a0a';
    ctx.beginPath();
    ctx.arc(x + side * 9 * open, y - 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#5a3418';
  ctx.beginPath();
  ctx.ellipse(x, y, 3.5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  brightEyes(ctx, x, y - 5, 2.2, 1.7, '#ffe35a');
}
