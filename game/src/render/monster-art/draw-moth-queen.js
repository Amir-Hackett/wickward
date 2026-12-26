// The Moth Queen: great cream wings with orange eye-spots beating slowly, a furred body and a small
// wax crown; her wings spread wide as she winds up a beat.
import { brightEyes } from './bright-eyes.js';

export function drawMothQueen(ctx, m, x, y, t, wind) {
  // Her wings beat slower than her brood's, and open wide as a beat winds up.
  const flap = 0.55 + Math.abs(Math.sin(t * 6 + m.id)) * 0.35 + wind * 0.4;
  ctx.strokeStyle = '#4a3020';
  ctx.lineWidth = 2;
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#f2e2b8';
    ctx.beginPath();
    ctx.ellipse(x + side * 20 * flap, y - 8, 22 * flap, 15, side * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d6b884';
    ctx.beginPath();
    ctx.ellipse(x + side * 14 * flap, y + 10, 13 * flap, 10, -side * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ff8a3a';
    ctx.beginPath();
    ctx.arc(x + side * 24 * flap, y - 9, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2a1408';
    ctx.beginPath();
    ctx.arc(x + side * 24 * flap, y - 9, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8a6440';
  ctx.beginPath();
  ctx.ellipse(x, y, 7, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffd86a';
  ctx.beginPath();
  ctx.moveTo(x - 7, y - 16);
  ctx.lineTo(x - 7, y - 24);
  ctx.lineTo(x - 3, y - 19);
  ctx.lineTo(x, y - 26);
  ctx.lineTo(x + 3, y - 19);
  ctx.lineTo(x + 7, y - 24);
  ctx.lineTo(x + 7, y - 16);
  ctx.closePath();
  ctx.fill();
  brightEyes(ctx, x, y - 11, 4, 2.8, '#ffb04a');
}
