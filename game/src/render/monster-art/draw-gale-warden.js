// The Gale Warden: a great ice-blue thundercloud with a face, its cheeks swelling as it draws breath,
// streamers of wind curling off its edges.
import { brightEyes } from './bright-eyes.js';

export function drawGaleWarden(ctx, m, x, y, t, wind) {
  // The whole cloud swells by a quarter as it draws its breath.
  const puff = 1 + wind * 0.25;
  ctx.strokeStyle = 'rgba(200,236,255,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const a = t * 1.5 + (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 30, y + Math.sin(a) * 20, 8, a, a + 2.4);
    ctx.stroke();
  }
  ctx.fillStyle = '#9fd2f0';
  ctx.strokeStyle = '#1c3a58';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (const [dx, dy, r] of [[-18, 2, 13], [-6, -10, 15], [10, -9, 14], [20, 3, 12], [0, 8, 16]]) {
    ctx.moveTo(x + dx * puff + r * puff, y + dy);
    ctx.arc(x + dx * puff, y + dy, r * puff, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#d8f0ff';
  ctx.beginPath();
  ctx.arc(x - 8, y - 12, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffb0c0';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(x + side * 12 * puff, y + 4, 4 + wind * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#1c2a48';
  ctx.beginPath();
  ctx.ellipse(x, y + 7, 3 + wind * 2, 4 - wind * 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
  brightEyes(ctx, x, y - 4, 6, 3.4, '#ffffff');
}
